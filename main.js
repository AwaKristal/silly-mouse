Game.registerMod('SillyMouse', {
    init: function () {
        var oldStyle = document.getElementById('SillyMouseStyle');
        if (oldStyle) oldStyle.remove();

        var defaultUrl = 'https://i.postimg.cc/1R6kNbHK/mouse123.png';
        var pointerUrl = 'https://i.postimg.cc/3xSS6H7d/mouseclick123.png';

        var style = document.createElement('style');
        style.id = 'SillyMouseStyle';
        style.textContent = [
            'html, body, #game, #sectionLeft, #sectionMiddle, #sectionRight {',
            '  cursor: url("' + defaultUrl + '") 4 4, auto !important;',
            '}',
            '#bigCookie, .crate, .product, .storeSection, .optionButton, .clickable, .button, .subButton, .close, .menuClose, .titleButton, .ascendButton, .legacyButton, .shimmer, [onclick], [onmouseup], [onmousedown], a, button, [style*="cursor: pointer"], [style*="cursor:pointer"] {',
            '  cursor: url("' + pointerUrl + '") 4 4, pointer !important;',
            '}'
        ].join('\n');

        document.head.appendChild(style);

        // Refuerza elementos dinámicos que cambian su estilo en tiempo de ejecución
        if (window.SillyMouseObserver) {
            window.SillyMouseObserver.disconnect();
        }

        function applyPointerCursor(el) {
            if (!el || !el.style) return;
            var computed = window.getComputedStyle(el);
            if (computed && computed.cursor === 'pointer') {
                el.style.setProperty('cursor', 'url("' + pointerUrl + '") 4 4, pointer', 'important');
            }
        }

        function scanAll() {
            var all = document.querySelectorAll('*');
            for (var i = 0; i < all.length; i++) {
                applyPointerCursor(all[i]);
            }
        }

        scanAll();

        window.SillyMouseObserver = new MutationObserver(function (mutations) {
            for (var i = 0; i < mutations.length; i++) {
                var m = mutations[i];
                if (m.type === 'attributes' && m.attributeName === 'style') {
                    applyPointerCursor(m.target);
                } else if (m.addedNodes && m.addedNodes.length > 0) {
                    for (var j = 0; j < m.addedNodes.length; j++) {
                        var node = m.addedNodes[j];
                        if (node.nodeType === 1) {
                            applyPointerCursor(node);
                            if (node.querySelectorAll) {
                                var children = node.querySelectorAll('*');
                                for (var k = 0; k < children.length; k++) {
                                    applyPointerCursor(children[k]);
                                }
                            }
                        }
                    }
                }
            }
        });

        window.SillyMouseObserver.observe(document.body || document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    },
    save: function () {},
    load: function () {}
});