browser.runtime.onInstalled.addListener(async () => {
	browser.contextMenus.create({
	  id: "makaUndo",
	  title: "Undo the Kittens!",
	  type: 'normal',
	  contexts: ['page'],
	});
});

// send to relevant tab on menu click

browser.contextMenus.onClicked.addListener(async (info, tab) => {
	if (info.menuItemId === "makaUndo") {
		browser.tabs.sendMessage(tab.id, { action: "makaUndo" });
	}
});

browser.runtime.onInstalled.addListener(function(details) {
  if (details.reason === "update") {	  
	  if (Date.now() < 1798675186000){
		  browser.tabs.create({ url: "/charity26/appeal26.html"});
	  }
	  
  }
});

