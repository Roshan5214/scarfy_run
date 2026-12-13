const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const screen = {
        width: 600,
        height: 600,
        title: "SCARFY RUN",
        fps: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    return { screen };
};

const update = (world) => {};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.GRAY);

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
