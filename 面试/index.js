class Find {
    constructor (data) {
        this.data = data;
        this.cbs = [];
    }

    where(reg) {
        this.data = this.data.filter(item => {
            return item.title.match(reg);
        });
        console.log('执行完成');
        return this;
    }
    orderBy() {
        console.log('排序');
    }
}

const data = [
    {
        userid: '1',
        title: '1',
    },
    {
        userid: '2',
        title: '2',
    },
    {
        userid: '3',
        title: '3',
    },
]

const f = new Find(data);
f.where(/^\d/).orderBy('userid')