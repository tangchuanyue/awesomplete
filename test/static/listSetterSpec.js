describe("Awesomplete list setter edge cases", function () {

	$.fixture("listEdgeCases");

	subject(function () { return new Awesomplete(this.element, this.options) });

	def("element", "#no-options");

	describe("empty array", function () {
		it("assigns empty array", function () {
			this.subject.list = [];
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("single element array", function () {
		it("assigns single element array", function () {
			this.subject.list = ["Single"];
			expect(this.subject._list).toEqual(["Single"]);
		});

		it("assigns single element array with object", function () {
			this.subject.list = [{ label: "JavaScript", value: "JS" }];
			expect(this.subject._list).toEqual([{ label: "JavaScript", value: "JS" }]);
		});
	});

	describe("array with empty string", function () {
		it("includes empty string in array", function () {
			this.subject.list = ["", "a", "b"];
			expect(this.subject._list).toEqual(["", "a", "b"]);
		});

		it("handles array with multiple empty strings", function () {
			this.subject.list = ["", "", "c"];
			expect(this.subject._list).toEqual(["", "", "c"]);
		});
	});

	describe("select element with disabled options", function () {
		it("excludes disabled options from select element", function () {
			this.subject.list = "#select-with-disabled";
			expect(this.subject._list).toEqual([
				{ label: "Option A", value: "a" },
				{ label: "Option C", value: "c" }
			]);
		});

		it("handles empty select element", function () {
			this.subject.list = "#select-empty";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("datalist element with disabled options", function () {
		it("excludes disabled options from datalist element", function () {
			this.subject.list = "#datalist-with-disabled";
			expect(this.subject._list).toEqual([
				{ label: "Item X", value: "x" },
				{ label: "Item Z", value: "z" }
			]);
		});
	});

	describe("empty string list value", function () {
		it("throws error when list is empty string", function () {
			expect(function () {
				this.subject.list = "";
			}.bind(this)).toThrowError(DOMException, "Failed to execute 'querySelector' on 'Document': The provided selector is empty.");
		});
	});

	describe("string without comma", function () {
		it("treats string without comma as selector and returns empty array when not found", function () {
			this.subject.list = "NoSuchElement";
			expect(this.subject._list).toEqual([]);
		});

		it("treats single word as selector and returns empty array when not found", function () {
			this.subject.list = "SingleWord";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("selector pointing to empty element", function () {
		it("handles empty list element", function () {
			this.subject.list = "#empty-list";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("selector pointing to whitespace-only element", function () {
		it("handles whitespace-only list element", function () {
			this.subject.list = "#whitespace-list";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("constructor with edge case lists", function () {
		it("assigns empty array from constructor", function () {
			this.options = { list: [] };
			expect(this.subject._list).toEqual([]);
		});

		it("assigns single element array from constructor", function () {
			this.options = { list: ["Single"] };
			expect(this.subject._list).toEqual(["Single"]);
		});

		it("assigns array with empty string from constructor", function () {
			this.options = { list: ["", "a", "b"] };
			expect(this.subject._list).toEqual(["", "a", "b"]);
		});
	});
});
