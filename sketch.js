const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const screen = {
        width: 600,
        height: 600,
        title: "SCARFY RUN",
        fps: 10,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    const bgColor = { r: 96, g: 96, b: 96, a: 255 };
    const image = r.LoadTexture("scarfy.png");
    const frameWidth = 246;
    const source = { x: 0, y: 0, width: frameWidth, height: 344 };
    const frames = 6;

    return {
        screen,
        bgColor,
        image,
        frameWidth,
        source,
        frames,
        presentFrame: 0,
    };
};

const update = (world) => {
    const { source, frameWidth, presentFrame, frames } = world;
    const nextFrame = presentFrame + 1;

    world.presentFrame = presentFrame + 1 < frames ? nextFrame : 0;
    source.x = presentFrame * frameWidth;
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(world.bgColor);

    r.DrawTextureRec(world.image, world.source, { x: 150, y: 150 }, r.WHITE);

    r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
