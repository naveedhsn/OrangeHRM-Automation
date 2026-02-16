class Logger {
    constructor() {
        this.colors = {
            reset: '\x1b[0m',
            cyan: '\x1b[36m',   // For Steps
            green: '\x1b[32m',  // For Pass
            red: '\x1b[31m',    // For Fail
            yellow: '\x1b[33m', // For Warn
            white: '\x1b[37m'   // For Info
        };
    }

    //Helper to get current timestamp
    getTimestamp() {
        return new Date().toISOString().replace('T', ' ').substring(0, 19);
    }

    // Print function
    print(level, message, colorCode) {
        const timestamp = this.getTimestamp();
        console.log(`${colorCode}[${timestamp}] [${level}] ${message}${this.colors.reset}`);
    }

    step(message) {this.print('STEP', message, this.colors.cyan);}

    pass(message) {this.print('PASS', message, this.colors.green);}

    fail(message) {this.print('FAIL', message, this.colors.red);}

    info(message) {this.print('INFO', message, this.colors.white);}

    warn(message) {this.print('WARN', message, this.colors.yellow);}
}
export default new Logger();