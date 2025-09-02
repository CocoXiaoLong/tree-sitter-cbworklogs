import XCTest
import SwiftTreeSitter
import TreeSitterCbworklogs

final class TreeSitterCbworklogsTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_cbworklogs())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Worklogs grammar")
    }
}
