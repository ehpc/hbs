'use strict'

var childProcess = require('child_process')
var fs = require('fs')
var path = require('path')
var version = process.argv[2].split('.')
var major = Number(version[0])
var minor = Number(version[1])
var prefix = path.resolve(process.argv[3])
var bin = path.dirname(process.execPath)
var npm = process.platform === 'win32'
  ? path.join(bin, 'node_modules/npm/bin/npm-cli.js')
  : path.join(bin, '../lib/node_modules/npm/bin/npm-cli.js')
var shim = path.join(prefix, 'npm-shim')
var mocha = '7.2.0'
var supertest = '4.0.2'

if (major === 0 && minor < 10) {
  mocha = '2.5.3'
  supertest = '1.1.0'
} else if (major < 4) {
  mocha = '3.5.3'
  supertest = '2.0.0'
} else if (major < 6) {
  mocha = '5.2.0'
  supertest = '3.4.2'
} else if (major < 8) {
  mocha = '6.2.2'
}

install(['install', '--omit=dev', '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund'])
install(['install', '--prefix', prefix, '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund',
  'mocha@' + mocha, 'supertest@' + supertest, 'rimraf@2.7.1'])

fs.mkdirSync(shim, { recursive: true })
if (process.platform === 'win32') {
  fs.writeFileSync(path.join(shim, 'npm.cmd'), '@echo off\r\n"' + process.execPath + '" "' + npm + '" %* --ignore-scripts\r\n')
} else {
  fs.writeFileSync(path.join(shim, 'npm'), '#!/bin/sh\nexec "' + process.execPath + '" "' + npm + '" "$@" --ignore-scripts\n', { mode: 493 })
}

function install (args) {
  var result = childProcess.spawnSync(process.execPath, [npm].concat(args), { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status || 1)
}
