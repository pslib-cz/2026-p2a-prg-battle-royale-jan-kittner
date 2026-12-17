const combatants: Enemy[] = []

abstract class Enemy {
    constructor (
        private _name: string,
        protected _maxHealth: number,
        protected _health: number,
        private _damage: number,
        private _isAlive: boolean
    ) {}
    

    get hp(): number {
        return this._health;
    };

    get maxHP(): number {
        return this._maxHealth;
    };

    get isAlive(): boolean {
        return this._isAlive;
    };

    set receiveDamage (amount: number): void {
        this._health = this._health - amount
        }
}
