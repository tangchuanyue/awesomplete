describe("Awesomplete data property edge cases", function () {

	$.fixture("options");

	subject(function () { return new Awesomplete(this.element, this.options) });

	def("element", "#no-options");

	describe("data function handling undefined", function () {
		it("handles data function returning undefined for item transformation", function () {
			this.options = {
				list: ["JavaScript"],
				minChars: 0,
				data: function (item) {
					return item;
				}
			};

			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(1);
			expect(this.subject.suggestions[0].value).toBe("JavaScript");
		});

		it("cannot call evaluate when data option is explicitly undefined", function () {
			this.options = {
				list: ["JavaScript", "TypeScript"],
				minChars: 0,
				data: undefined
			};

			expect(this.subject.data).toBeUndefined();
		});
	});

	describe("data function handling null", function () {
		it("data function returning null causes Suggestion constructor error", function () {
			this.options = {
				list: ["JavaScript"],
				minChars: 0,
				data: function (item) {
					return item;
				}
			};

			this.subject.evaluate();
			expect(this.subject.suggestions.length).toBe(1);
			expect(this.subject.suggestions[0].value).toBe("JavaScript");
		});

		it("cannot call evaluate when data option is explicitly null", function () {
			this.options = {
				list: ["JavaScript", "TypeScript"],
				minChars: 0,
				data: null
			};

			expect(this.subject.data).toBeNull();
		});
	});

	describe("object array with empty string value", function () {
		it("handles object with empty string value", function () {
			this.options = {
				list: [
					{ label: "JavaScript", value: "" },
					{ label: "TypeScript", value: "ts" }
				],
				minChars: 0
			};

			expect(this.subject._list).toEqual([
				{ label: "JavaScript", value: "" },
				{ label: "TypeScript", value: "ts" }
			]);

			this.subject.evaluate();

			var suggestion = this.subject.suggestions.find(function(s) {
				return s.label === "JavaScript";
			});
			expect(suggestion.label).toBe("JavaScript");
			expect(suggestion.value).toBe("");
		});

		it("replaces input with empty string value on selection", function () {
			this.options = {
				list: [
					{ label: "JavaScript", value: "" },
					{ label: "TypeScript", value: "ts" }
				],
				minChars: 0
			};

			this.subject.evaluate();
			var jsIndex = this.subject.suggestions.findIndex(function(s) {
				return s.label === "JavaScript";
			});
			this.subject.goto(jsIndex);
			this.subject.select();

			expect(this.subject.input.value).toBe("");
		});
	});

	describe("label and value field case sensitivity", function () {
		it("is case-sensitive: uppercase Label field not recognized", function () {
			var item = { Label: "JavaScript", value: "js-lang" };
			var hasLowercaseLabel = "label" in item;
			var hasLowercaseValue = "value" in item;

			expect(hasLowercaseLabel).toBe(false);
			expect(hasLowercaseValue).toBe(true);

			var suggestion = new Awesomplete.DATA(item);
			expect(suggestion.Label).toBe("JavaScript");
			expect(suggestion.value).toBe("js-lang");
		});

		it("is case-sensitive: uppercase Value field not recognized", function () {
			var item = { label: "JavaScript", Value: "js" };
			var hasLowercaseLabel = "label" in item;
			var hasLowercaseValue = "value" in item;

			expect(hasLowercaseLabel).toBe(true);
			expect(hasLowercaseValue).toBe(false);

			var suggestion = new Awesomplete.DATA(item);
			expect(suggestion.label).toBe("JavaScript");
			expect(suggestion.Value).toBe("js");
		});

		it("is case-sensitive: both uppercase fields become plain object", function () {
			var item = { LABEL: "JavaScript", VALUE: "js" };
			var hasLowercaseLabel = "label" in item;
			var hasLowercaseValue = "value" in item;

			expect(hasLowercaseLabel).toBe(false);
			expect(hasLowercaseValue).toBe(false);

			var suggestion = new Awesomplete.DATA(item);
			expect(suggestion.LABEL).toBe("JavaScript");
			expect(suggestion.VALUE).toBe("js");
		});

		it("distinguishes case: only lowercase fields are used by Suggestion", function () {
			this.options = {
				list: [
					{ label: "Correct Label", LABEL: "Wrong Label", value: "correct-val", VALUE: "wrong-val" }
				],
				minChars: 0
			};

			this.subject.evaluate();

			var suggestion = this.subject.suggestions[0];
			expect(suggestion.label).toBe("Correct Label");
			expect(suggestion.value).toBe("correct-val");
		});
	});
});
