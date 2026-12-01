greet = ()=>{
    console.log(this);
}

greet();

const stopWatch = {
    second: 0,
    start: function(){
        setInterval(()=>{
            this.second++;
            console.log(this.second);
        },1000);
    }
}

stopWatch.start();