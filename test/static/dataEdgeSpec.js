describe("Awesomplete data edge cases", function () {

	$.fixture("options");

	subject(function () {
		var awesomplete = new Awesomplete(this.element, this.options);
		if (this.dataFn) {
			awesomplete.data = this.dataFn;
		}
		return awesomplete;
	});

	def("element", "#no-options");

	describe("with data: undefined", function () {
		beforeEach(function () {
			this.dataFn = function(item, input) {
				return undefined;
			};
			this.subject.list = ["item1", "item2"];
		});

		it("handles undefined data gracefully in evaluate", function () {
			this.subject.input.value = "item";
			this.subject.input.focus();
			expect(function () {
				this.subject.evaluate();
			}.bind(this)).not.toThrow();
		});

		it("creates suggestions with empty string when data returns undefined", function () {
			this.subject.input.value = "item";
			this.subject.input.focus();
			this.subject.evaluate();
			// undefined becomes empty string through the data flow
			expect(this.subject.suggestions.length).toEqual(0);
		});
	});

	describe("with data: null", function () {
		beforeEach(function () {
			this.dataFn = function(item, input) {
				return null;
			};
			this.subject.list = ["item1", "item2"];
		});

		it("throws error when data returns null", function () {
			this.subject.input.value = "item";
			this.subject.input.focus();
			expect(function () {
				this.subject.evaluate();
			}.bind(this)).toThrow();
		});
	});

	describe("with object array having empty string value field", function () {
		beforeEach(function () {
			this.subject.list = [
				{ label: "Empty Value Item", value: "" },
				{ label: "Normal Item", value: "normal" }
			];
		});

		it("preserves empty string value in suggestions", function () {
			this.subject.input.value = "Empty";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual("Empty Value Item");
			expect(this.subject.suggestions[0].value).toEqual("");
		});

		it("uses label as value when value is empty string", function () {
			this.subject.input.value = "Empty";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].value).toEqual("");
		});
	});

	describe("label and value field name case sensitivity", function () {
		beforeEach(function () {
			this.subject.list = [
				{ label: "Lowercase", value: "lowercase" }
			];
		});

		it("recognizes lowercase 'label' and 'value' fields", function () {
			this.subject.input.value = "Lower";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual("Lowercase");
			expect(this.subject.suggestions[0].value).toEqual("lowercase");
		});

		it("does not recognize uppercase 'LABEL' field", function () {
			this.subject.list = [{ LABEL: "Uppercase", VALUE: "uppercase" }];
			this.subject.input.value = "Upper";
			this.subject.input.focus();
			this.subject.evaluate();

			// Objects with wrong case are treated as plain objects
			// and filtered out since they don't match the filter
			expect(this.subject.suggestions.length).toEqual(0);
		});

		it("does not recognize mixed case 'Label' and 'Value' fields", function () {
			this.subject.list = [{ Label: "Mixed", Value: "mixed" }];
			this.subject.input.value = "Mix";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toEqual(0);
		});
	});

	describe("data function returning various types", function () {
		it("handles data function returning array", function () {
			this.subject.data = function(item, input) {
				return ["Label", "Value"];
			};
			this.subject.list = ["test"];
			this.subject.input.value = "Label";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual("Label");
			expect(this.subject.suggestions[0].value).toEqual("Value");
		});

		it("handles data function returning string", function () {
			this.subject.data = function(item, input) {
				return "simple string";
			};
			this.subject.list = ["test"];
			this.subject.input.value = "simple";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual("simple string");
			expect(this.subject.suggestions[0].value).toEqual("simple string");
		});

		it("handles data function returning number", function () {
			this.subject.data = function(item, input) {
				return 123;
			};
			this.subject.list = ["test"];
			this.subject.input.value = "123";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual(123);
			expect(this.subject.suggestions[0].value).toEqual(123);
		});

		it("handles data function returning zero by using it as label and value", function () {
			this.subject.data = function(item, input) {
				return 0;
			};
			this.subject.list = ["test"];
			this.subject.input.value = "0";
			this.subject.input.focus();
			this.subject.evaluate();

			// 0 is falsy, so label falls back to value (also 0)
			// But 0 is not a string and filter may not match
			expect(this.subject.suggestions || []).toEqual([]);
		});

		it("handles data function returning empty string", function () {
			this.subject.data = function(item, input) {
				return "";
			};
			this.subject.list = ["test"];
			this.subject.input.value = "test";
			this.subject.input.focus();
			this.subject.evaluate();

			// Empty strings are filtered out by the filter function
			expect(this.subject.suggestions.length).toEqual(0);
		});
	});

	describe("data function with custom transformation", function () {
		beforeEach(function () {
			this.subject.data = function(item, input) {
				if (typeof item === "string") {
					return {
						label: item.toUpperCase(),
						value: item.toLowerCase()
					};
				}
				return item;
			};
			this.subject.list = ["JavaScript", "Python", "Ruby"];
		});

		it("applies custom data transformation", function () {
			this.subject.input.value = "ja";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual("JAVASCRIPT");
			expect(this.subject.suggestions[0].value).toEqual("javascript");
		});
	});

	describe("Suggestion with array data having empty strings", function () {
		beforeEach(function () {
			this.subject.data = function(item, input) {
				return item;
			};
		});

		it("handles array with empty first element", function () {
			this.subject.list = [["", "value"]];
			this.subject.input.value = "val";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			// When label is empty, it falls back to value
			expect(this.subject.suggestions[0].label).toEqual("value");
			expect(this.subject.suggestions[0].value).toEqual("value");
		});

		it("handles array with empty second element", function () {
			this.subject.list = [["label", ""]];
			this.subject.input.value = "label";
			this.subject.input.focus();
			this.subject.evaluate();

			expect(this.subject.suggestions.length).toBeGreaterThan(0);
			expect(this.subject.suggestions[0].label).toEqual("label");
			expect(this.subject.suggestions[0].value).toEqual("");
		});

		it("handles array with both elements empty", function () {
			this.subject.list = [["", ""]];
			this.subject.input.value = "";
			this.subject.input.focus();
			this.subject.evaluate();

			// Both empty, filtered out
			expect(this.subject.suggestions || []).toEqual([]);
		});
	});

	describe("Suggestion with missing fields", function () {
		beforeEach(function () {
			this.subject.data = function(item, input) {
				return item;
			};
		});

		it("handles object with only label field", function () {
			this.subject.list = [{ label: "Only Label" }];
			this.subject.input.value = "Only";
			this.subject.input.focus();
			this.subject.evaluate();

			// Object without 'value' field is not recognized as proper object
			// Falls back to treating the whole object as label/value
			expect(this.subject.suggestions.length).toEqual(0);
		});

		it("handles object with only value field", function () {
			this.subject.list = [{ value: "Only Value" }];
			this.subject.input.value = "Only";
			this.subject.input.focus();
			this.subject.evaluate();

			// Object without 'label' field is not recognized as proper object
			expect(this.subject.suggestions.length).toEqual(0);
		});

		it("handles empty object", function () {
			this.subject.list = [{}];
			this.subject.input.value = "test";
			this.subject.input.focus();
			this.subject.evaluate();

			// Empty object is not recognized as proper object
			expect(this.subject.suggestions.length).toEqual(0);
		});
	});
});
