SHELL := /bin/bash
NODE := node
NPM := npm

# дефолтная тема
THEME ?= github-light

# список тем (можешь расширять)
THEMES := github-light github-dark tokyo-night dracula spring-dark

.PHONY: help install themes render render-all-themes render-open clean

help:
	@echo "Available commands:"
	@echo ""
	@echo "  make install"
	@echo "  make themes"
	@echo "  make render [THEME=...]"
	@echo "  make render-all-themes"
	@echo "  make render-open [THEME=...]"
	@echo "  make clean"
	@echo ""
	@echo "Examples:"
	@echo "  make render"
	@echo "  make render THEME=github-dark"
	@echo "  make render-all-themes"

install:
	$(NPM) install

themes:
	$(NODE) scripts/render-all.mjs --list-themes

render:
	@echo "Rendering with theme: $(THEME)"
	$(NODE) scripts/render-all.mjs --theme $(THEME)

render-all-themes:
	@for theme in $(THEMES); do \
		echo "Rendering theme: $$theme"; \
		$(NODE) scripts/render-all.mjs --theme $$theme; \
	done

render-open: render
	open output/$(THEME)

clean:
	rm -rf output