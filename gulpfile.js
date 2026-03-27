const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const imagemin = require('gulp-imagemin');


function comprimeImagens() {
    return gulp.src('./src/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('./build/images'));
}

function comprimeJavaScript() {
    return gulp.src('./src/scripts/*.js')
    .pipe(gulp.dest('./build/scripts'));
}

function compilaSass () {
    return gulp.src('./src/styles/main.scss')
    .pipe(sass())
    .pipe(cleanCSS())
    .pipe(gulp.dest('./build/styles'));
}

exports.images = comprimeImagens;
exports.styles = compilaSass;
exports.scripts = comprimeJavaScript;

exports.default = function() {
    gulp.watch('./src/styles/*.scss', {ignoreInitial: false }, gulp.series(compilaSass));
    gulp.watch('./src/scripts/*.js', {ignoreInitial: false }, gulp.series(comprimeJavaScript));
    gulp.watch('./src/images/*', {ignoreInitial: false }, gulp.series(comprimeImagens));
}