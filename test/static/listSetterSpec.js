describe("Awesomplete list setter edge cases", function () {

	$.fixture("options");

	subject(function () { return new Awesomplete(this.element, this.options) });

	def("element", "#no-options");

	describe("array edge cases", function () {
		it("handles empty array", function () {
			this.subject.list = [];
			expect(this.subject._list).toEqual([]);
		});

		it("handles single element array", function () {
			this.subject.list = ["Only One"];
			expect(this.subject._list).toEqual(["Only One"]);
		});

		it("handles array with empty string", function () {
			this.subject.list = ["", "a", "b"];
			expect(this.subject._list).toEqual(["", "a", "b"]);
		});
	});

	describe("string edge cases", function () {
		it("handles string without commas (not a list) - attempts element lookup", function () {
			this.subject.list = "JustAStringWithoutCommas";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("element edge cases", function () {
		it("skips disabled children in select", function () {
			this.subject.list = "#select-with-disabled";
			expect(this.subject._list).toEqual([
				{ label: "Enabled Option", value: "Enabled Option" },
				{ label: "Another Enabled", value: "Another Enabled" }
			]);
		});

		it("skips disabled children, includes empty value attribute option (uses text)", function () {
			this.subject.list = "#datalist-with-disabled";
			expect(this.subject._list).toEqual([
				{ label: "First Item", value: "First Item" },
				{ label: "Empty Value", value: "Empty Value" },
				{ label: "Last Item", value: "Last Item" }
			]);
		});

		it("handles selector pointing to empty element", function () {
			this.subject.list = "#empty-element";
			expect(this.subject._list).toEqual([]);
		});

		it("handles selector pointing to element with only whitespace", function () {
			this.subject.list = "#whitespace-element";
			expect(this.subject._list).toEqual([]);
		});

		it("handles direct reference to empty element", function () {
			this.subject.list = $("#empty-element");
			expect(this.subject._list).toEqual([]);
		});

		it("handles direct reference to element with only whitespace", function () {
			this.subject.list = $("#whitespace-element");
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("with active input", function() {
		beforeEach(function() {
			this.subject.input.focus();
		});

		it("evaluates completer when setting empty array", function() {
			spyOn(this.subject, "evaluate");
			this.subject.list = [];

			expect(this.subject.evaluate).toHaveBeenCalled();
		});

		it("evaluates completer when setting single element array", function() {
			spyOn(this.subject, "evaluate");
			this.subject.list = ["Only One"];

			expect(this.subject.evaluate).toHaveBeenCalled();
		});
	});
});
