// Use colorTool.help(); for more help info.








const hexChars = '0123456789ABCDEF'; const hexList = []; for (const x of hexChars) { for (const y of hexChars) { hexList.push(`${x}${y}`); } }; hexList.push("ERR");
function calcHSL(r, g, b) {
    const c = { max: Math.max(r, g, b), min: Math.min(r, g, b) };
    const delta = c.max - c.min;
    const l = (c.max + c.min) / 2;
    let s;
    let h;
    if (delta === 0) {
        s = 0;
        h = 0;
    } else {
        s = delta / (1 - Math.abs((2 * l) - 1));
        if (c.max === r) h = 60 * (((g - b) / delta) % 6);
        else if (c.max === g) h = 60 * (((b - r) / delta) + 2);
        else h = 60 * (((r - g) / delta) + 4);
        h = ((h % 360) + 360) % 360;
    }
    return [
        Math.round(h),
        Math.round(s * 100),
        Math.round(l * 100),
    ];
};
function calcRGB(h, s, l) {
    const valid = {
        h: ((h % 360) + 360) % 360,
        s: s / 100,
        l: l / 100,
    };

    const c = (1 - Math.abs(2 * valid.l - 1)) * valid.s;
    const x = c * (1 - Math.abs(((valid.h / 60) % 2) - 1));
    const m = valid.l - c / 2;

    let r1 = 0;
    let g1 = 0;
    let b1 = 0;

    if (valid.h < 60) {
        [r1, g1, b1] = [c, x, 0];
    } else if (valid.h < 120) {
        [r1, g1, b1] = [x, c, 0];
    } else if (valid.h < 180) {
        [r1, g1, b1] = [0, c, x];
    } else if (valid.h < 240) {
        [r1, g1, b1] = [0, x, c];
    } else if (valid.h < 300) {
        [r1, g1, b1] = [x, 0, c];
    } else {
        [r1, g1, b1] = [c, 0, x];
    }

    return [
        Math.round((r1 + m) * 255),
        Math.round((g1 + m) * 255),
        Math.round((b1 + m) * 255),
    ];
}

function resizeValue(value, min, max) {
    if (value <= min) return min;
    if (value >= max) return max;
    return value;
}
function toRGBChannel(value) {;
    if (Number.isFinite(value)) {
        return resizeValue(value, 0, 255) / 255;
    } else {
        return 0;
    }
}
function HexToRGBChannel(value) {
    const index = hexList.findIndex((item) => item === value);
    if (index === -1) return 256;
    else return index
}
const validType = ["RGB", "HEX", "HSL"];
const colorTool = {
    converter: (change, value) => {
        if (change && typeof change === "object" && !Array.isArray(change)) {
            if (!validType.includes(change.from) || !validType.includes(change.to)) {
                console.error("TypeError: Properties 'from' or 'to' got invalid TypeColor name.");
                return null;
            }
            const from = change.from;
            const to = change.to;
            if (from === "RGB") {
                if (!Array.isArray(value)) {
                    console.error("ValueError: Invalid 'from' type. Expected number[]. ");
                    return null;
                };
                const R = toRGBChannel(Math.round(value[0]));
                const G = toRGBChannel(Math.round(value[1]));
                const B = toRGBChannel(Math.round(value[2]));
                if (to === "HEX") {
                    return `#${hexList[Math.round(R * 255)]}${hexList[Math.round(G * 255)]}${hexList[Math.round(B * 255)]}`;
                };
                if (to === "HSL") {
                    return calcHSL(R, G, B);
                };
                return value;
            } else if (from === "HEX") {
                if (typeof value !== "string") {
                    console.error("ValueError: Invalid 'value' type. Expected string.");
                    return null;
                };
                if (value.startsWith("#")) {
                    if (value.length === 7) {
                        const R = HexToRGBChannel(value.slice(1, 3).toUpperCase());
                        if (R === 256) {
                            console.error("ValueError:", R, "is not a valid Hex code.");
                            return null;
                        }
                        const G = HexToRGBChannel(value.slice(3, 5).toUpperCase());
                        if (G === 256) {
                            console.error("ValueError:", G, "is not a valid Hex code.");
                            return null;
                        }
                        const B = HexToRGBChannel(value.slice(5, 7).toUpperCase());
                        if (B === 256) {
                            console.error("ValueError:", B, "is not a valid Hex code.");
                            return null;
                        }
                        if (to === "RGB") {
                            return [R, G, B];
                        } else if (to === "HSL") {
                            return calcHSL(R / 255, G / 255, B / 255);
                        };
                        return value;
                    } else if (value.length === 4) {
                        const R = HexToRGBChannel(value.slice(1, 2).repeat(2).toUpperCase());
                        if (R === 256) {
                            console.error("ValueError:", R, "is not a valid Hex code.");
                            return null;
                        }
                        const G = HexToRGBChannel(value.slice(2, 3).repeat(2).toUpperCase());
                        if (G === 256) {
                            console.error("ValueError:", G, "is not a valid Hex code.");
                            return null;
                        }
                        const B = HexToRGBChannel(value.slice(3, 4).repeat(2).toUpperCase());
                        if (B === 256) {
                            console.error("ValueError:", B, "is not a valid Hex code.");
                            return null;
                        }
                        if (to === "RGB") {
                            return [R, G, B];
                        } else if (to === "HSL") {
                            return calcHSL(R / 255, G / 255, B / 255);
                        };
                        return value;
                    } else {
                        console.error(`FormatError: Can not read Hex value > "${value}".`)
                        return null;
                    }
                } else {
                    console.error("FormatError: Hex value must start with a sharp letter.");
                    return null;
                }
            } else if (from === "HSL") {
                if (!Array.isArray(value)) {
                    console.error("ValueError: Invalid 'value' type. Expected number[]. ");
                    return null;
                };
                const H = resizeValue(value[0], 0, 360);
                const S = resizeValue(value[1], 0, 100);
                const L = resizeValue(value[2], 0, 100);
                const result = calcRGB(H, S, L);
                if (to === "RGB") {
                    return result;
                } else if (to === "HEX") {
                    return `#${hexList[result[0]]}${hexList[result[1]]}${hexList[result[2]]}`
                }
                return value;
            } else {
                console.error("UnknownError:", from, "is not a TypeColor name.");
                return null;
            }

        } else {
            console.error("ValueError: Change parameter must be a valid object, required properties 'from' and 'to'.");
            return null;
        }
    },
    help: () => {
        console.log("Help Menu\nThis tool had made by an indie developer. You can use this tool free and helpful.\n\nColorTool library just has 2 category, help and converter, nothing else :p\n\n\nTo use the converter tool, the format look like this:\ncolorTool.converter(_change_, _value_)\nThe param change must be an valid object. Properties are 'from' and 'to'. It'll read `_change_.from` and `_change_.to`.\n\nExample code:\ncolorTool.converter(\n\t{\n\t\tfrom: 'RGB',\n\t\tto: 'HSL'\n\t},\n\t[255, 128, 255],\n)\n//That'll return the array => [300, 100, 75]\n\nFrom and To are only valid with 3 values 'RGB', 'HEX', 'HSL' (Upper case required!).");
    }
}
