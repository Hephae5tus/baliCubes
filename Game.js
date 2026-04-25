class Game {
    constructor() {
        this.players = [new Player("Игрок 1"), new Player("Игрок 2")];
        this.turn = 0;
        this.dice = [0,0];
        this.rolled = false;
        this.render();
    }

    roll() {
        if (this.rolled) return;
        if (this.players[this.turn].win()) return;
        
        this.dice = [
            Math.floor(Math.random() * 6) + 1,
            Math.floor(Math.random() * 6) + 1
        ];
        this.rolled = true;

        if (!this.hasPossibleMoves()) {
            this.turn = this.turn === 0 ? 1 : 0;
            this.rolled = false;
            this.dice = [0,0];
        }

        this.render();
    }

    hasPossibleMoves() {
        if (!this.rolled) return false;
        let [d1, d2] = this.dice;
        let player = this.players[this.turn];
        let sum = d1 + d2;
        if (player.has(sum)) return true;
        if (player.has(d1) && player.has(d2)) return true;
        return false;
    }

    removeSum() {
        if (!this.rolled) return;
        let [d1, d2] = this.dice;
        let sum = d1 + d2;
        let player = this.players[this.turn];
        
        if (!player.has(sum)) return;
        
        player.remove(sum);
        this.afterMove();
    }

    removeBoth() {
        if (!this.rolled) return;
        let [d1, d2] = this.dice;
        let player = this.players[this.turn];
        
        if (!player.has(d1) || !player.has(d2)) return;
        
        player.remove(d1);
        player.remove(d2);
        this.afterMove();
    }

    afterMove() {
        if (this.players[this.turn].win()) {
            this.render();
            alert(this.players[this.turn].name + " ПОБЕДИЛ!");
            return;
        }
        
        this.turn = this.turn === 0 ? 1 : 0;
        this.rolled = false;
        this.dice = [0,0];
        this.render();
    }

    render() {
        let html = '<div class="game">';
        
        for (let i = 0; i < this.players.length; i++) {
            let p = this.players[i];
            let activeClass = (i === this.turn && !p.win()) ? 'active' : '';
            
            html += `<div class="player ${activeClass}">
                <div class="name">${p.name}</div>
                <div class="numbers">`;
            
            for (let n = 1; n <= 12; n++) {
                let has = p.has(n);
                let removedClass = has ? '' : 'removed';
                html += `<div class="num ${removedClass}">${n}</div>`;
            }
            
            html += `</div></div>`;
        }
        
        let diceText = this.rolled ? `${this.dice[0]} + ${this.dice[1]} = ${this.dice[0]+this.dice[1]}` : '-- + -- = --';
        let winnerExists = this.players[0].win() || this.players[1].win();
        
        let canRemoveSum = false;
        let canRemoveBoth = false;
        
        if (this.rolled && !winnerExists && !this.players[this.turn].win()) {
            let [d1, d2] = this.dice;
            let sum = d1 + d2;
            let player = this.players[this.turn];
            if (player.has(sum)) canRemoveSum = true;
            if (player.has(d1) && player.has(d2)) canRemoveBoth = true;
        }
        
        html += `<div class="dice-area">
            <div class="dice"> ${diceText}</div>
            <button id="rollBtn" ${winnerExists ? 'disabled' : ''}>БРОСИТЬ</button>
            <div class="action-buttons">
                <button id="sumBtn" class="action-btn" ${!canRemoveSum ? 'disabled' : ''}>Удалить сумму (${this.rolled ? this.dice[0]+this.dice[1] : '?'})</button>
                <button id="bothBtn" class="action-btn" ${!canRemoveBoth ? 'disabled' : ''}>Удалить оба (${this.rolled ? this.dice[0] + ' и ' + this.dice[1] : '?'})</button>
            </div>
        </div></div>`;
        
        document.getElementById('app').innerHTML = html;
        
        let rollBtn = document.getElementById('rollBtn');
        if (rollBtn) rollBtn.onclick = () => this.roll();
        
        let sumBtn = document.getElementById('sumBtn');
        if (sumBtn) sumBtn.onclick = () => this.removeSum();
        
        let bothBtn = document.getElementById('bothBtn');
        if (bothBtn) bothBtn.onclick = () => this.removeBoth();
    }
}

new Game();