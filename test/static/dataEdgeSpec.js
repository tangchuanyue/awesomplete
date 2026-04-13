describe("Awesomplete data edge cases", function () {

	$.fixture("plain");

	subject(function () { return new Awesomplete("#plain", this.options) });

	describe("data function returning undefined", function () {
		beforeEach(function () {
			this.options = {
				list: ["item1", "item2"],
				data: function () { return undefined; }
			};
		});

		it("handles undefined returned from data function", function () {
			this.subject.input.value = "item";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(0);
		});
	});

	describe("data function returning null", function () {
		beforeEach(function () {
			this.options = {
				list: ["item1", "item2"],
				data: function () { return null; }
			};
		});

		it("throws error when data function returns null", function () {
			this.subject.input.value = "item";
			expect(function () {
				this.subject.evaluate();
			}.bind(this)).toThrowError(TypeError, "Cannot use 'in' operator to search for 'label' in null");
		});
	});

	describe("object array with empty value field", function () {
		beforeEach(function () {
			this.options = {
				list: [
					{ label: "Label A", value: "" },
					{ label: "Label B", value: "b" },
					{ label: "", value: "c" }
				]
			};
		});

		it("includes object with empty value in list", function () {
			expect(this.subject._list).toEqual([
				{ label: "Label A", value: "" },
				{ label: "Label B", value: "b" },
				{ label: "", value: "c" }
			]);
		});

		it("handles empty value during evaluation", function () {
			this.subject.input.value = "Label";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBeGreaterThan(0);
		});
	});

	describe("label and value field case sensitivity", function () {
		it("does not recognize uppercase Label field (treats as primitive)", function () {
			this.options = {
				list: [{ Label: "JavaScript", value: "JS" }]
			};
			this.subject.input.value = "JS";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(0);
		});

		it("does not recognize uppercase Value field (treats as primitive)", function () {
			this.options = {
				list: [{ label: "JavaScript", Value: "JS" }]
			};
			this.subject.input.value = "Java";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(0);
		});

		it("does not recognize both uppercase fields (treats as primitive)", function () {
			this.options = {
				list: [{ Label: "JavaScript", Value: "JS" }]
			};
			this.subject.input.value = "Java";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(0);
		});

		it("recognizes lowercase label and value fields", function () {
			this.options = {
				list: [{ label: "JavaScript", value: "JS" }]
			};
			this.subject.input.value = "Java";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(1);
			expect(this.subject.suggestions[0].value).toBe("JS");
			expect(this.subject.suggestions[0].label).toBe("JavaScript");
		});
	});

	describe("data function with custom transformation", function () {
		beforeEach(function () {
			this.options = {
				list: ["item1", "item2"],
				data: function (item, input) {
					return { label: item.toUpperCase(), value: item };
				}
			};
		});

		it("transforms items using custom data function", function () {
			this.subject.input.value = "item";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(2);
			expect(this.subject.suggestions[0].label).toBe("ITEM1");
			expect(this.subject.suggestions[0].value).toBe("item1");
		});
	});

	describe("data function receiving input parameter", function () {
		beforeEach(function () {
			this.receivedInput = null;
			this.options = {
				list: ["item1", "item2"],
				data: function (item, input) {
					this.receivedInput = input;
					return item;
				}.bind(this)
			};
		});

		it("receives current input value as second parameter", function () {
			this.subject.input.value = "test";
			this.subject.evaluate();
			expect(this.receivedInput).toBe("test");
		});
	});

	describe("Suggestion with missing fields", function () {
		it("treats object with only label field as primitive (no value field)", function () {
			this.options = {
				list: [{ label: "Only Label" }]
			};
			this.subject.input.value = "Only";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(0);
		});

		it("treats object with only value field as primitive (no label field)", function () {
			this.options = {
				list: [{ value: "Only Value" }]
			};
			this.subject.input.value = "Only";
			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(0);
		});
	});
});
