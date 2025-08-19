Url = {
    //taken from https://stackoverflow.com/questions/827368/using-the-get-parameter-of-a-url-in-javascript
    get get(){
        var vars= {};
        if(window.location.search.length!==0)
            window.location.search.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value){
                key=decodeURIComponent(key);
                if(typeof vars[key]==="undefined") {vars[key]= decodeURIComponent(value);}
                else {vars[key]= [].concat(vars[key], decodeURIComponent(value));}
            });
        return vars;
    }
};

document.addEventListener("DOMContentLoaded", (event) => {
    let decoded = atob(Url.get.u)
    console.log(decoded)
    // redirect to the decoded URL
    window.location.href = decoded;
});

