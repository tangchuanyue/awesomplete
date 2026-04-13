describe("Awesomplete list setter edge cases", function () {

	$.fixture("options");

	subject(function () { return new Awesomplete(this.element, this.options) });

	def("element", "#no-options");

	describe("with empty array", function () {
		it("sets _list to empty array", function () {
			this.subject.list = [];
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("with single element array", function () {
		it("sets _list with single item", function () {
			this.subject.list = ["only"];
			expect(this.subject._list).toEqual(["only"]);
		});
	});

	describe("with array containing empty strings", function () {
		it("preserves empty strings in array", function () {
			this.subject.list = ["", "a", "b"];
			expect(this.subject._list).toEqual(["", "a", "b"]);
		});
	});

	describe("with select element containing disabled options", function () {
		beforeEach(function () {
			var select = document.createElement("select");
			select.id = "test-select";

			var option1 = document.createElement("option");
			option1.value = "enabled1";
			option1.textContent = "Enabled 1";

			var option2 = document.createElement("option");
			option2.value = "disabled1";
			option2.textContent = "Disabled 1";
			option2.disabled = true;

			var option3 = document.createElement("option");
			option3.value = "enabled2";
			option3.textContent = "Enabled 2";

			var option4 = document.createElement("option");
			option4.value = "disabled2";
			option4.textContent = "Disabled 2";
			option4.disabled = true;

			select.appendChild(option1);
			select.appendChild(option2);
			select.appendChild(option3);
			select.appendChild(option4);

			fixture.el.appendChild(select);
		});

		it("excludes disabled options from _list", function () {
			this.subject.list = "#test-select";
			expect(this.subject._list).toEqual([
				{ label: "Enabled 1", value: "enabled1" },
				{ label: "Enabled 2", value: "enabled2" }
			]);
		});
	});

	describe("with empty string list value", function () {
		it("throws error when setting empty string as selector", function () {
			var me = this;
			expect(function () {
				me.subject.list = "";
			}).toThrow();
		});
	});

	describe("with string without commas", function () {
		it("does not split string without commas", function () {
			this.subject.list = "singleValue";
			// String without comma is treated as selector, element not found
			expect(this.subject._list).toEqual([]);
		});

		it("treats string without commas as selector and returns empty when element not found", function () {
			this.subject.list = "notAnElement";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("with selector pointing to empty element", function () {
		beforeEach(function () {
			var emptyList = document.createElement("ul");
			emptyList.id = "empty-ul-list";
			fixture.el.appendChild(emptyList);
		});

		it("sets _list to empty array for empty element", function () {
			this.subject.list = "#empty-ul-list";
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("with selector pointing to whitespace-only element", function () {
		beforeEach(function () {
			var whitespaceList = document.createElement("ul");
			whitespaceList.id = "whitespace-list";

			var li = document.createElement("li");
			li.textContent = "   ";
			whitespaceList.appendChild(li);

			fixture.el.appendChild(whitespaceList);
		});

		it("excludes whitespace-only items from list", function () {
			this.subject.list = "#whitespace-list";
			// Whitespace-only text is trimmed to empty string, and empty values are excluded
			expect(this.subject._list).toEqual([]);
		});
	});

	describe("with null list value", function () {
		it("does not modify _list when setting null", function () {
			var originalList = this.subject._list;
			this.subject.list = null;
			expect(this.subject._list).toEqual(originalList);
		});
	});

	describe("with undefined list value", function () {
		it("does not modify _list when setting undefined", function () {
			var originalList = this.subject._list;
			this.subject.list = undefined;
			expect(this.subject._list).toEqual(originalList);
		});
	});

	describe("with number list value", function () {
		it("does not modify _list when setting number", function () {
			var originalList = this.subject._list;
			this.subject.list = 123;
			expect(this.subject._list).toEqual(originalList);
		});
	});

	describe("with object list value", function () {
		it("does not modify _list when setting plain object", function () {
			var originalList = this.subject._list;
			this.subject.list = { not: "valid" };
			expect(this.subject._list).toEqual(originalList);
		});
	});
});
