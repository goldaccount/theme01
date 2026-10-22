// ==UserScript==
// @name         twitter full link
// @namespace    https://x.com
// @version      2999-01-01
// @description  Replace Twitter shortened links with full links
// @author       anon
// @match        https://x.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

function replacelink() {
// Select all <a> elements whose href starts with "https://t.co/"
	const twitterLinks = document.querySelectorAll('a[href^="https://t.co/"]');
	
	twitterLinks.forEach(a => {
	    // 1. Change aria-hidden to false on the <a> element
	    a.setAttribute('aria-hidden', 'false');
	
	    // 2. Find all <span aria-hidden="true"> inside
	    const targetspan = a.querySelectorAll('span[aria-hidden="true"]');
	
	    if (targetspan.length > 0) {
	        // Concat the text content of all the matching spans
	        //let fulllink = Array.from(targetspan).map(span => span.textContent).join('');
	
	        // NOTE: If the full URL spans across text nodes outside the spans
	        let fulllink = a.textContent.trim();
			//remove trailing ... and tracking elements
			fulllink = fulllink.replace('…','').replace(/&utm.*/,'');
	        console.log(fulllink);
	
	        // 3. set a href to the trimmed full link 
	        a.setAttribute('href', fulllink);
	
	        // 4. replace all span elements with its inner text & trim 
	        targetspan.forEach(span => {span.outerHTML = span.innerText.replace('…','').replace(/&utm.*/,'')});
	        //targetspan.forEach(span => span.setAttribute('aria-hidden', 'false'));
	    }
    });
}

document.addEventListener('mouseover', (event) => {
    const link = event.target.closest('a[href^="https://t.co/"]');
    if (link) {
        replacelink(link);
    }
});
