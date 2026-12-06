const { load } = require('@commitizen/config')
const { prompter: ccPrompter } = require('cz-conventional-changelog')
const { getAuthors } = require('./src/authors')
const prompter = require('./src/prompter')

const config = load()
const coAuthors = getAuthors(config, process.env.CZ_CO_AUTHORS)

module.exports = {
  prompter: prompter(coAuthors, ccPrompter),
}
