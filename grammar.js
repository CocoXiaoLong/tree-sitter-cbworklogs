/**
 * @file Cbworklogs grammar for tree-sitter
 * @author Colin Sommerfeld
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "cbworklogs",

  rules: {
    source_file: $ => $._token,
    _token: $ => seq(
      repeat1($.alias),
      repeat1($.sequence)
    ),

    alias: $ => seq($.ii_ticket, $.kw_as, $.ii_alias),
    sequence: $ => seq(repeat1($._datetime), repeat1($._item)),

    _item: $ => choice(
      seq($.ii_ticket, $.text, $.kw_commit),
      seq($.ii_ticket, $.text, optional($.kw_commit))
    ),

    _datetime: $ => choice(
      $.i_date,
      $.i_time,
    ),

    _keyword: $ => choice(
      $.kw_as,
      $.kw_commit
    ),

    i_date: _ => /\d\d\.\d\d\.\d\d\d\d/,
    i_time: _ => /\d\d:\d\d/,

    ii_ticket: _ => /[A-Z]+?-\d+/,
    ii_alias: _ => /[A-Za-z]+/,

    kw_commit: _ => /x/,
    kw_as: _ => / as /,

    text: _ => /[a-zA-Z0-9 ]*? /
  }
});
