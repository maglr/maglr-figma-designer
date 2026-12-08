// Maglr design checks, from the "Figma to Maglr" plugin 3e8f995 (2026-12-08).
// Run the whole file with the Figma MCP server's use_figma tool. It reads the file and changes nothing.
// It returns { page, version, checked, counts, findings, omitted }; each finding names the layer
// (nodeId, nodeName, path), the rule, its severity (warning or info), what the import does and the fix.

// The ids of the sections or frames to check, all on one page ("12:34"). Empty: the current selection,
// or else every section and frame on the first page.
const TARGET_NODE_IDS = [];

function getSceneFrames(nodes) {
    const frames = [];
    for (const node of nodes) {
        if (node.type === 'FRAME')
            frames.push(node);
        else if (node.type === 'SECTION')
            frames.push(...getSceneFrames(node.children));
    }
    return frames;
}
function isVisibleInDocument(node) {
    for (let current = node; current; current = current.parent) {
        if ('visible' in current && current.visible === false)
            return false;
    }
    return true;
}
function chooseExportFormat(node) {
    if (!('exportSettings' in node) || !Array.isArray(node.exportSettings))
        return null;
    const formats = new Set(node.exportSettings.map((s) => s.format));
    if (formats.has('SVG'))
        return 'SVG';
    if (formats.has('PNG'))
        return 'PNG';
    if (formats.has('JPG'))
        return 'JPG';
    return null;
}
const PHOTO_SHAPE_TYPES = new Set(['RECTANGLE', 'ELLIPSE', 'POLYGON', 'STAR', 'VECTOR', 'BOOLEAN_OPERATION']);
function getAppearanceFallbackReason(node) {
    if (node.visible === false)
        return null;
    const fills = 'fills' in node && Array.isArray(node.fills) ? node.fills : [];
    const strokes = 'strokes' in node ? node.strokes : [];
    const visibleStrokes = strokes.filter(paint => paint.visible !== false && (paint.opacity ?? 1) > 0);
    const visibleFills = fills.filter(paint => paint.visible !== false && (paint.opacity ?? 1) > 0);
    const hasEffects = 'effects' in node && node.effects.some(effect => effect.visible);
    const hasImageTreatment = visibleFills.some(paint => paint.type === 'IMAGE' &&
        ((paint.opacity ?? 1) < 1 || Object.keys(paint.filters ?? {}).some(key => paint.filters?.[key] !== 0)));
    if (hasImageTreatment && (!PHOTO_SHAPE_TYPES.has(node.type) || visibleStrokes.length > 0 || visibleFills.length > 1 || hasEffects)) {
        return 'image paint with separate decoration';
    }
    return null;
}
const isVisiblePaint = (paint) => paint.visible !== false && (paint.opacity ?? 1) > 0;
const isWhite = (paint) => paint.type === 'SOLID' && paint.color.r === 1 && paint.color.g === 1 && paint.color.b === 1;
function getMaskRoute(node) {
    const luminance = 'maskType' in node && node.maskType === 'LUMINANCE';
    if (node.type !== 'TEXT' && (!('children' in node) || node.type === 'BOOLEAN_OPERATION')) {
        if (!luminance)
            return 'editable';
        const fills = 'fills' in node && Array.isArray(node.fills) ? node.fills : [];
        const strokes = 'strokes' in node ? node.strokes : [];
        return [...fills, ...strokes].filter(isVisiblePaint).every(isWhite) ? 'editable' : 'raster';
    }
    return isOutlineShape(node, luminance, true) ? 'outline' : 'raster';
}
function isOutlineShape(node, luminance, isMaskRoot = false) {
    if (!node.visible)
        return true;
    if (!isMaskRoot && 'isMask' in node && node.isMask)
        return false;
    if ('opacity' in node && node.opacity !== 1)
        return false;
    if ('blendMode' in node && node.blendMode !== 'NORMAL' && node.blendMode !== 'PASS_THROUGH')
        return false;
    if ('effects' in node && node.effects.some(effect => effect.visible))
        return false;
    if ('strokes' in node && node.strokes.some(isVisiblePaint))
        return false;
    if (!('fills' in node) || !Array.isArray(node.fills))
        return 'children' in node && node.type === 'GROUP' && node.children.every(child => isOutlineShape(child, luminance));
    const fills = node.fills.filter(isVisiblePaint);
    if ('children' in node && node.type !== 'BOOLEAN_OPERATION') {
        if (fills.length > 0 || ('clipsContent' in node && node.clipsContent))
            return false;
        return node.children.every(child => isOutlineShape(child, luminance));
    }
    return fills.every(paint => paint.type === 'SOLID' && (paint.opacity ?? 1) === 1 && (!luminance || isWhite(paint)));
}

function isVectorDrawing(node) {
    if (node.type !== 'GROUP' && node.type !== 'FRAME')
        return false;
    if (node.type === 'FRAME' && (node.layoutMode !== 'NONE' ||
        [...(Array.isArray(node.fills) ? node.fills : []), ...node.strokes].some(paint => paint.visible !== false)))
        return false;
    if (node.effects.some(effect => effect.visible) || (node.blendMode !== 'NORMAL' && node.blendMode !== 'PASS_THROUGH'))
        return false;
    const parts = node.children.filter(child => child.visible);
    const isPlain = (part) => part.type === 'VECTOR' && !part.rotation && !part.isMask &&
        !part.effects.some(effect => effect.visible) && part.opacity === 1;
    if (parts.length === 0 || !parts.every(isPlain))
        return false;
    const look = (part) => JSON.stringify([
        (Array.isArray(part.fills) ? part.fills : []).filter(paint => paint.visible !== false),
        part.strokes.filter(paint => paint.visible !== false), part.strokeWeight,
    ]);
    return parts.every(part => look(part) === look(parts[0]));
}
function importedChildren(node) {
    if (!('children' in node) || node.type === 'BOOLEAN_OPERATION' || chooseExportFormat(node) || isVectorDrawing(node))
        return [];
    return node.children;
}
function importedKind(node) {
    if (node.type === 'TEXT')
        return 'text';
    if (chooseExportFormat(node))
        return 'image';
    if (isVectorDrawing(node))
        return 'vector';
    if ('layoutMode' in node && node.layoutMode !== 'NONE' && importedChildren(node).length > 0)
        return 'stack';
    if (importedChildren(node).length > 0)
        return 'group';
    if ('fills' in node && Array.isArray(node.fills) && node.fills.some(paint => paint.type === 'IMAGE'))
        return 'image';
    return node.type === 'RECTANGLE' || node.type === 'ELLIPSE' || node.type === 'FRAME' ? 'shape' : 'vector';
}
function flowsInAutoLayout(node) {
    const parent = node.parent;
    return !!parent && 'layoutMode' in parent && parent.layoutMode !== 'NONE' &&
        !('layoutPositioning' in node && node.layoutPositioning === 'ABSOLUTE');
}
const canPairLayers = (desktop, mobile) => importedKind(desktop) === importedKind(mobile) && flowsInAutoLayout(desktop) === flowsInAutoLayout(mobile);
function matchFrameLayers(desktopFrame, mobileFrame) {
    const matches = new Map();
    const matchedMobile = new Set();
    const pairLeftovers = (desktopItems, mobileItems) => {
        const only = (items, kind) => {
            const ofKind = items.filter(item => importedKind(item) === kind);
            return ofKind.length === 1 ? ofKind[0] : undefined;
        };
        return desktopItems
            .map((desktop) => [desktop, only(desktopItems, importedKind(desktop)) && only(mobileItems, importedKind(desktop))])
            .filter((pair) => !!pair[1] && canPairLayers(pair[0], pair[1]));
    };
    const matchLevel = (desktopItems, mobileItems) => {
        const unmatchedMobile = new Set(mobileItems);
        const unmatchedDesktop = [];
        const pairs = [];
        const occurrences = new Map();
        for (const desktop of desktopItems) {
            const occurrence = occurrences.get(desktop.name) ?? 0;
            occurrences.set(desktop.name, occurrence + 1);
            const mobile = mobileItems.filter(item => item.name === desktop.name)[occurrence];
            if (!mobile || !canPairLayers(desktop, mobile)) {
                unmatchedDesktop.push(desktop);
                continue;
            }
            unmatchedMobile.delete(mobile);
            pairs.push([desktop, mobile]);
        }
        pairs.push(...pairLeftovers(unmatchedDesktop, [...unmatchedMobile]));
        for (const [desktop, mobile] of pairs) {
            matches.set(desktop, mobile);
            matchedMobile.add(mobile);
            matchLevel(importedChildren(desktop), importedChildren(mobile));
        }
    };
    const unmatchedRoots = (roots, isMatched) => {
        const found = [];
        const walk = (items, parentMatched) => items.forEach(item => {
            const itemMatched = isMatched(item);
            if (!itemMatched && parentMatched)
                found.push(item);
            walk(importedChildren(item), itemMatched);
        });
        walk(roots, true);
        return found;
    };
    matchLevel(desktopFrame.children, mobileFrame.children);
    return {
        matches,
        desktopOnly: unmatchedRoots(desktopFrame.children, node => matches.has(node)),
        mobileOnly: unmatchedRoots(mobileFrame.children, node => matchedMobile.has(node)),
    };
}

const DESIGN_CHECK_MAX_PER_RULE = 20;
const DESIGN_CHECK_RULES = {
    'frame-skipped': {
        title: 'Frame left out',
        severity: 'info',
        message: 'Left out when copied as scenes: a frame in a section becomes a scene only with "/ Desktop" or "/ Mobile" at the end of its name.',
        fix: 'Add the breakpoint to its name if this frame is a scene. Notes and labels can stay as they are.',
    },
    'scene-without-mobile': {
        title: 'Scene without a mobile frame',
        severity: 'info',
        message: 'Named as a desktop frame while other scenes here have a mobile frame, but none has this name: the scene gets no phone layout of its own. Fine when the desktop layout works on phones.',
        fix: 'Optional: add a frame with the same name ending in "/ Mobile" for a phone layout of its own.',
    },
    'scene-without-desktop': {
        title: 'Mobile frame without a desktop frame',
        severity: 'info',
        message: 'This mobile frame has no desktop frame with the same name, so it becomes a scene of its own.',
        fix: 'Give the desktop and mobile frame the same name before the breakpoint.',
    },
    'layer-only-on-desktop': {
        title: 'Layer only on desktop',
        severity: 'info',
        message: 'The mobile frame has no layer with this name in the same place, so it stays a separate desktop layer, hidden on phones. Both breakpoints still look as drawn.',
        fix: 'Optional: give the mobile layer the same name and nesting to make them one element that is edited once.',
    },
    'layer-only-on-mobile': {
        title: 'Layer only on mobile',
        severity: 'info',
        message: 'The desktop frame has no layer with this name in the same place, so it stays a separate phone layer, hidden on desktop. Both breakpoints still look as drawn.',
        fix: 'Optional: give the desktop layer the same name and nesting to make them one element that is edited once.',
    },
    'layers-not-paired': {
        title: 'Mobile layers not paired',
        severity: 'info',
        message: 'None of the layers in this mobile frame has a desktop counterpart by name, so the scene holds both sets of layers, each hidden on the other breakpoint.',
        fix: 'Optional: name the mobile layers as their desktop versions to make them one element each.',
    },
    'later-state': {
        title: 'Later state',
        severity: 'info',
        message: 'Only the first state of a design is imported; this frame shows a later state.',
        fix: 'Keep it as a reference and describe the change in the Build notes.',
    },
    'extra-sticky': {
        title: 'Extra sticky scene',
        severity: 'warning',
        message: 'Imported as a regular scene: a page has one sticky scene and keeps at least one regular scene.',
        fix: 'Keep one "· sticky" frame per section, next to at least one regular scene.',
    },
    'popup-panel': {
        title: 'Popup without one panel',
        severity: 'warning',
        message: 'Popup imported as a page: a popup frame needs exactly one visible layer, the panel.',
        fix: 'Put the popup content in one panel frame and hide any backdrop layer.',
    },
    'export-setting': {
        title: 'Export setting',
        severity: 'info',
        message: 'Has an export setting, so it is copied as one image and its layers are dropped.',
        fix: 'Keep it for logos and illustrations; remove the export setting to keep the layers editable.',
    },
    'kept-as-image': {
        title: 'Image treatment',
        severity: 'warning',
        message: 'Copied as an image: its image paint has opacity or filters, which Maglr applies to the whole element, and the layer also has a stroke, an effect or another fill.',
        fix: 'Put the treated image in a layer of its own, or accept the image.',
    },
    'raster-mask': {
        title: 'Mask copied as image',
        severity: 'warning',
        message: 'Maglr cannot draw this mask, so the mask and the layers it clips are copied as one image.',
        fix: 'Mask with a shape, an image, or a text or group of plain opaque fills (alpha, no strokes or effects).',
    },
    'nested-mask': {
        title: 'Nested mask',
        severity: 'info',
        message: 'A mask inside layers that are already masked does not render well.',
        fix: 'Use one mask level.',
    },
    'grid-auto-layout': {
        title: 'Grid auto layout',
        severity: 'warning',
        message: 'Figma\'s grid auto layout is not read.',
        fix: 'Use horizontal or vertical auto layout; wrap for rows of tiles.',
    },
    'line-layer': {
        title: 'Separate line',
        severity: 'info',
        message: 'A separate line does not move with its block when the layout reflows.',
        fix: 'Draw it as a stroke on the frame it belongs to (per side: top only, bottom only).',
    },
    'text-without-style': {
        title: 'Text without a text style',
        severity: 'info',
        message: 'Text without a text style arrives with loose font values.',
        fix: 'Apply a text style (named Desktop/… and Mobile/… for the two breakpoints).',
    },
    'missing-image': {
        title: 'Missing image',
        severity: 'warning',
        message: 'This image cannot be read from the file and will be missing in Maglr.',
        fix: 'Place the image again in Figma.',
    },
    'prototype-interaction': {
        title: 'Prototype interaction',
        severity: 'info',
        message: 'Prototype interactions are not imported, except an Open link on a button.',
        fix: 'Describe the interaction in the Build notes; it is set up in Maglr.',
    },
    'rotation-in-auto-layout': {
        title: 'Rotation in auto layout',
        severity: 'info',
        message: 'Rotation only survives in freeform scenes, and this layer sits in auto layout.',
        fix: 'Rotate the content inside an image or SVG export, or place the layer in a freeform scene.',
    },
    'viewer-chrome': {
        title: 'Viewer chrome reference',
        severity: 'warning',
        message: 'A viewer chrome reference layer is visible and would be imported.',
        fix: 'Hide or delete it before copying: the viewer draws its own controls.',
    },
};
const DESIGN_CHECK_BREAKPOINT_SUFFIX = /(?:^|[\s/\\\-–—|·:_([]+)(desktop|mobile|phone)\s*[)\]]?\s*$/i;
const DESIGN_CHECK_BREAKPOINT_WITH_STATE = /\/\s*(desktop|mobile|phone)\s*[·:|\-–—]\s*(\S.*?)\s*$/i;
const DESIGN_CHECK_MOBILE_MAX_WIDTH = 600;
function readBreakpoint(name) {
    const toBreakpoint = (word) => word.toLowerCase() === 'desktop' ? 'desktop' : 'mobile';
    const match = DESIGN_CHECK_BREAKPOINT_SUFFIX.exec(name);
    if (match)
        return { breakpoint: toBreakpoint(match[1]), baseName: name.slice(0, match.index).trim() };
    const withState = DESIGN_CHECK_BREAKPOINT_WITH_STATE.exec(name);
    if (!withState)
        return null;
    return { breakpoint: toBreakpoint(withState[1]), baseName: name.slice(0, withState.index).trim(), state: withState[2] };
}
const baseNameKey = (name) => name.trim().replace(/\s+/g, ' ').toLowerCase();
const hasRoleWord = (name, word) => name.split('·').some(part => new RegExp(`^${word}(?![a-z])`, 'i').test(part.trim()));
function inReadingOrder(layers) {
    const boxes = layers.map((layer, index) => {
        const box = layer.absoluteBoundingBox;
        const top = box ? box.y : layer.y;
        return { layer, index, top, bottom: top + (box ? box.height : layer.height), left: box ? box.x : layer.x };
    }).sort((a, b) => (a.top - b.top) || (a.index - b.index));
    const rows = [];
    for (const box of boxes) {
        const row = rows[rows.length - 1];
        if (row && box.top - row[0].top <= Math.min(row[0].bottom - row[0].top, box.bottom - box.top) / 2)
            row.push(box);
        else
            rows.push([box]);
    }
    return rows.reduce((order, row) => order.concat(row.sort((a, b) => (a.left - b.left) || (a.index - b.index)).map(box => box.layer)), []);
}
function getSceneSources(roots) {
    const sources = [];
    const loose = { inSection: false, frames: [] };
    const addSection = (section) => {
        const children = inReadingOrder(section.children);
        sources.push({ inSection: true, frames: children.filter((child) => child.type === 'FRAME') });
        children.forEach(child => { if (child.type === 'SECTION')
            addSection(child); });
    };
    for (const root of inReadingOrder(roots)) {
        if (root.type === 'SECTION')
            addSection(root);
        else if (root.type === 'FRAME') {
            if (loose.frames.length === 0)
                sources.push(loose);
            loose.frames.push(root);
        }
    }
    return sources;
}
function readSceneEntries({ inSection, frames }) {
    const read = frames.map(frame => ({ frame, read: readBreakpoint(frame.name) }));
    const named = read.filter(item => item.read).map(item => ({ frame: item.frame, named: true, ...item.read }));
    if (inSection)
        return { entries: named, skipped: read.filter(item => !item.read).map(item => item.frame) };
    const byWidth = read.map(({ frame, read: breakpoint }) => breakpoint
        ? { frame, named: true, ...breakpoint }
        : { frame, named: false, breakpoint: frame.width <= DESIGN_CHECK_MOBILE_MAX_WIDTH ? 'mobile' : 'desktop', baseName: frame.name });
    const has = (breakpoint) => byWidth.some(entry => entry.breakpoint === breakpoint);
    if (has('desktop') && has('mobile'))
        return { entries: byWidth, skipped: [] };
    return {
        entries: byWidth.map(entry => entry.named ? entry : { ...entry, breakpoint: 'desktop', baseName: '' }),
        skipped: [],
    };
}
function pairSceneEntries(entries) {
    const desktops = entries.filter(entry => entry.breakpoint === 'desktop');
    const mobiles = entries.filter(entry => entry.breakpoint === 'mobile');
    const pairs = [];
    const paired = new Set();
    for (const desktop of desktops) {
        if (!desktop.baseName)
            continue;
        const mobile = mobiles.find(candidate => !paired.has(candidate) && baseNameKey(candidate.baseName) === baseNameKey(desktop.baseName));
        if (!mobile)
            continue;
        paired.add(desktop).add(mobile);
        pairs.push({ desktop, mobile });
    }
    const lonelyDesktops = desktops.filter(entry => !paired.has(entry));
    const lonelyMobiles = mobiles.filter(entry => !paired.has(entry));
    if (lonelyDesktops.length === 1 && lonelyMobiles.length === 1)
        return [...pairs, { desktop: lonelyDesktops[0], mobile: lonelyMobiles[0] }];
    return [
        ...pairs,
        ...lonelyDesktops.map(desktop => ({ desktop, mobile: null })),
        ...lonelyMobiles.map(mobile => ({ desktop: null, mobile })),
    ];
}
function visibleFlowLayers(frame) {
    return frame.children.filter(child => {
        if (!child.visible)
            return false;
        const isSpacer = child.type === 'FRAME' && child.children.length === 0 &&
            !(Array.isArray(child.fills) && child.fills.some(isVisiblePaint)) && !child.strokes.some(isVisiblePaint);
        return !isSpacer;
    });
}
function hasUnstyledText(node) {
    if (node.characters.length === 0)
        return false;
    if (node.textStyleId !== figma.mixed)
        return node.textStyleId === '';
    return node.getStyledTextSegments(['textStyleId']).some(segment => segment.textStyleId === '');
}
function hasPrototypeInteraction(node) {
    if (!('reactions' in node))
        return false;
    return node.reactions.some(reaction => {
        const actions = reaction.actions ?? (reaction.action ? [reaction.action] : []);
        return actions.some(action => action.type !== 'URL');
    });
}
function isLineLayer(node) {
    if (node.type === 'LINE')
        return true;
    if (node.type !== 'RECTANGLE')
        return false;
    const fills = Array.isArray(node.fills) ? node.fills : [];
    if (fills.some(paint => paint.type === 'IMAGE'))
        return false;
    return Math.min(node.width, node.height) <= 2 && Math.max(node.width, node.height) >= 16;
}
function runDesignChecks(roots) {
    const findings = [];
    const omitted = {};
    const counts = { warning: 0, info: 0 };
    const reported = new Set();
    const leftOut = new Set();
    let layers = 0;
    let scenes = 0;
    const report = (rule, node, path) => {
        const key = `${rule}:${node.id}`;
        if (reported.has(key))
            return;
        reported.add(key);
        const definition = DESIGN_CHECK_RULES[rule];
        counts[definition.severity] += 1;
        if (findings.filter(finding => finding.rule === rule).length >= DESIGN_CHECK_MAX_PER_RULE) {
            omitted[rule] = (omitted[rule] ?? 0) + 1;
            return;
        }
        findings.push({ rule, ...definition, nodeId: node.id, nodeName: node.name, path });
    };
    const reportUnpairedLayers = (desktopFrame, mobileFrame, popup) => {
        const panels = [desktopFrame, mobileFrame].map(frame => visibleFlowLayers(frame));
        const panelOf = (layers) => layers[0];
        const isPopup = popup && panels.every(layers => layers.length === 1 && 'children' in layers[0]);
        const desktopRoot = isPopup ? panelOf(panels[0]) : desktopFrame;
        const mobileRoot = isPopup ? panelOf(panels[1]) : mobileFrame;
        const { matches, desktopOnly, mobileOnly } = matchFrameLayers(desktopRoot, mobileRoot);
        if (matches.size === 0) {
            if (mobileRoot.children.length > 0 && desktopRoot.children.length > 0)
                report('layers-not-paired', mobileFrame, mobileFrame.name);
            return;
        }
        const pathOf = (node, frame) => node.parent && node.parent !== frame
            ? `${pathOf(node.parent, frame)} › ${node.name}` : `${frame.name} › ${node.name}`;
        const drawingOf = (node) => {
            const parent = node.parent;
            const isDrawing = !!parent && parent !== desktopRoot && parent !== mobileRoot && 'children' in parent &&
                (parent.type === 'GROUP' || parent.type === 'FRAME') && parent.children.every(child => child.type === 'VECTOR');
            return isDrawing ? parent : node;
        };
        desktopOnly.map(drawingOf).forEach(node => report('layer-only-on-desktop', node, pathOf(node, desktopFrame)));
        mobileOnly.map(drawingOf).forEach(node => report('layer-only-on-mobile', node, pathOf(node, mobileFrame)));
    };
    for (const source of getSceneSources(roots)) {
        const { entries, skipped } = readSceneEntries(source);
        skipped.forEach(frame => {
            leftOut.add(frame.id);
            report('frame-skipped', frame, frame.name);
        });
        const seen = new Set();
        const firstStates = entries.filter(entry => {
            const key = `${entry.breakpoint}:${baseNameKey(entry.baseName)}`;
            const repeats = seen.has(key);
            seen.add(key);
            if (repeats && entry.state !== undefined) {
                leftOut.add(entry.frame.id);
                report('later-state', entry.frame, entry.frame.name);
                return false;
            }
            return true;
        });
        const pairs = pairSceneEntries(firstStates);
        const drawsMobile = firstStates.some(entry => entry.breakpoint === 'mobile');
        const drawsDesktop = firstStates.some(entry => entry.breakpoint === 'desktop');
        scenes += pairs.length;
        let stickies = 0;
        const regulars = pairs.filter(pair => !hasRoleWord((pair.desktop ?? pair.mobile).baseName || (pair.desktop ?? pair.mobile).frame.name, 'sticky')).length;
        for (const pair of pairs) {
            const entry = (pair.desktop ?? pair.mobile);
            const name = entry.baseName || entry.frame.name;
            const frames = [pair.desktop, pair.mobile].filter((item) => item !== null).map(item => item.frame);
            if (pair.desktop && !pair.mobile && pair.desktop.named && drawsMobile)
                report('scene-without-mobile', pair.desktop.frame, pair.desktop.frame.name);
            if (pair.mobile && !pair.desktop && pair.mobile.named && drawsDesktop)
                report('scene-without-desktop', pair.mobile.frame, pair.mobile.frame.name);
            if (pair.desktop && pair.mobile)
                reportUnpairedLayers(pair.desktop.frame, pair.mobile.frame, hasRoleWord(name, 'popup'));
            if (hasRoleWord(name, 'sticky')) {
                stickies += 1;
                if (stickies > 1 || regulars === 0)
                    frames.forEach(frame => report('extra-sticky', frame, frame.name));
            }
            if (hasRoleWord(name, 'popup')) {
                frames.filter(frame => visibleFlowLayers(frame).length !== 1).forEach(frame => report('popup-panel', frame, frame.name));
            }
        }
    }
    const visit = (node, path, clipped) => {
        if (!node.visible || leftOut.has(node.id))
            return;
        layers += 1;
        if (/^viewer chrome/i.test(node.name.trim()))
            return report('viewer-chrome', node, path);
        if (chooseExportFormat(node))
            return report('export-setting', node, path);
        if (getAppearanceFallbackReason(node))
            return report('kept-as-image', node, path);
        if ('layoutMode' in node && node.layoutMode === 'GRID')
            report('grid-auto-layout', node, path);
        if ('rotation' in node && Math.abs(node.rotation) > 0.5 && node.parent && 'layoutMode' in node.parent &&
            node.parent.layoutMode !== 'NONE' && !('layoutPositioning' in node && node.layoutPositioning === 'ABSOLUTE')) {
            report('rotation-in-auto-layout', node, path);
        }
        if (isLineLayer(node))
            report('line-layer', node, path);
        if (node.type === 'TEXT' && hasUnstyledText(node))
            report('text-without-style', node, path);
        if (hasPrototypeInteraction(node))
            report('prototype-interaction', node, path);
        if ('fills' in node && Array.isArray(node.fills) && node.fills.some(paint => paint.type === 'IMAGE' && paint.visible !== false && paint.imageHash && !figma.getImageByHash(paint.imageHash))) {
            report('missing-image', node, path);
        }
        if ('isMask' in node && node.isMask) {
            if (clipped)
                report('nested-mask', node, path);
            if (getMaskRoute(node) === 'raster')
                report('raster-mask', node, path);
        }
        if ('children' in node && node.type !== 'BOOLEAN_OPERATION') {
            let masked = clipped;
            for (const child of node.children) {
                visit(child, `${path} › ${child.name}`, masked);
                if (child.visible && 'isMask' in child && child.isMask)
                    masked = true;
            }
        }
    };
    for (const root of roots) {
        if (isVisibleInDocument(root.parent))
            visit(root, root.name, false);
    }
    return { version: 1, checked: { roots: roots.length, scenes, layers }, counts, findings, omitted };
}


const targets = [];
for (const id of TARGET_NODE_IDS) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node || !('visible' in node)) throw new Error(`No layer with id ${id} in this file`);
  targets.push(node);
}
const pageOf = (node) => { let page = node; while (page && page.type !== 'PAGE') page = page.parent; return page; };
const pages = [...new Set(targets.map(pageOf))];
if (pages.length > 1) throw new Error('Check the layers of one page per run');
if (pages[0] && pages[0] !== figma.currentPage) await figma.setCurrentPageAsync(pages[0]);
let roots = targets;
if (roots.length === 0) roots = figma.currentPage.selection;
if (roots.length === 0) roots = figma.currentPage.children.filter(node => node.type === 'SECTION' || node.type === 'FRAME');
return { page: figma.currentPage.name, ...runDesignChecks(roots) };
