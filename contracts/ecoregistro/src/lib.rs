#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Symbol};

#[derive(Clone, contracttype)]
pub struct Experience {
    pub name: String,
    pub description: String,
    pub co2_saved: i128,
    pub social_impact: String,
    pub creator: Address,
}

#[contract]
pub struct EcoRegistry;

#[contractimpl]
impl EcoRegistry {
    pub fn register_experience(
        env: Env,
        name: String,
        description: String,
        co2_saved: i128,
        social_impact: String,
        creator: Address,
    ) {
        let mut index: i128 = env.storage().get(&Symbol::new(&env, "exp_index")).unwrap_or(0);
        let key = Symbol::new(&env, &format!("experience_{}", index));
        let exp = Experience { name, description, co2_saved, social_impact, creator };
        env.storage().set(&key, &exp);
        index += 1;
        env.storage().set(&Symbol::new(&env, "exp_index"), &index);
    }

    pub fn get_experience(env: Env, idx: i128) -> Option<Experience> {
        let key = Symbol::new(&env, &format!("experience_{}", idx));
        env.storage().get(&key)
    }

    pub fn get_count(env: Env) -> i128 {
        env.storage().get(&Symbol::new(&env, "exp_index")).unwrap_or(0)
    }
}

mod test;
