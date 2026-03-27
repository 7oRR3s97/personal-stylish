import { subject } from '@casl/ability';
import { describe, expect, it } from 'vitest';
import { defineAbilityFor } from '../abilities';
import type { UserData } from '../types';

const adminUser: UserData = {
  _id: 'admin-1',
  name: 'Admin User',
  email: 'admin@taskly.com',
  role: 'ADMIN',
};

const memberUser: UserData = {
  _id: 'member-1',
  name: 'Member User',
  email: 'member@taskly.com',
  role: 'MEMBER',
};

const otherMemberUser: UserData = {
  _id: 'member-2',
  name: 'Other Member',
  email: 'other@taskly.com',
  role: 'MEMBER',
};

const ownTodo = {
  userId: 'member-1',
  title: 'My Todo',
  description: 'A todo',
  completed: false,
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

const otherTodo = {
  userId: 'member-2',
  title: 'Other Todo',
  description: 'Not mine',
  completed: false,
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

describe('defineAbilityFor', () => {
  describe('ADMIN role', () => {
    it('should allow ADMIN to manage all resources', () => {
      const ability = defineAbilityFor(adminUser);

      expect(ability.can('manage', 'all')).toBe(true);
    });

    it('should allow ADMIN to read any Todo', () => {
      const ability = defineAbilityFor(adminUser);

      expect(ability.can('read', subject('Todo', ownTodo))).toBe(true);
      expect(ability.can('read', subject('Todo', otherTodo))).toBe(true);
    });

    it('should allow ADMIN to create any Todo', () => {
      const ability = defineAbilityFor(adminUser);

      expect(ability.can('create', subject('Todo', ownTodo))).toBe(true);
    });

    it('should allow ADMIN to update any Todo', () => {
      const ability = defineAbilityFor(adminUser);

      expect(ability.can('update', subject('Todo', otherTodo))).toBe(true);
    });

    it('should allow ADMIN to delete any Todo', () => {
      const ability = defineAbilityFor(adminUser);

      expect(ability.can('delete', subject('Todo', otherTodo))).toBe(true);
    });
  });

  describe('MEMBER role', () => {
    it('should allow MEMBER to manage their own Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('manage', subject('Todo', ownTodo))).toBe(true);
    });

    it('should allow MEMBER to read their own Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('read', subject('Todo', ownTodo))).toBe(true);
    });

    it('should allow MEMBER to update their own Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('update', subject('Todo', ownTodo))).toBe(true);
    });

    it('should allow MEMBER to delete their own Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('delete', subject('Todo', ownTodo))).toBe(true);
    });

    it('should allow MEMBER to create their own Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('create', subject('Todo', ownTodo))).toBe(true);
    });

    it('should not allow MEMBER to update other users Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('update', subject('Todo', otherTodo))).toBe(false);
    });

    it('should not allow MEMBER to delete other users Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('delete', subject('Todo', otherTodo))).toBe(false);
    });

    it('should not allow MEMBER to read other users Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('read', subject('Todo', otherTodo))).toBe(false);
    });

    it('should not allow MEMBER to manage other users Todos', () => {
      const ability = defineAbilityFor(memberUser);

      expect(ability.can('manage', subject('Todo', otherTodo))).toBe(false);
    });

    it('should scope permissions based on userId match', () => {
      const abilityMember1 = defineAbilityFor(memberUser);
      const abilityMember2 = defineAbilityFor(otherMemberUser);

      expect(abilityMember1.can('update', subject('Todo', ownTodo))).toBe(true);
      expect(abilityMember2.can('update', subject('Todo', ownTodo))).toBe(
        false
      );

      expect(abilityMember2.can('update', subject('Todo', otherTodo))).toBe(
        true
      );
      expect(abilityMember1.can('update', subject('Todo', otherTodo))).toBe(
        false
      );
    });
  });

  describe('unauthenticated / invalid users', () => {
    it('should throw an error when user is undefined', () => {
      expect(() => defineAbilityFor(undefined)).toThrow(
        'Trying to use unknown role undefined'
      );
    });

    it('should throw an error when user has no role', () => {
      const noRoleUser = {
        _id: 'no-role',
        email: 'norole@taskly.com',
        role: undefined,
      } as unknown as UserData;

      expect(() => defineAbilityFor(noRoleUser)).toThrow(
        'Trying to use unknown role undefined'
      );
    });

    it('should throw an error for unknown role values', () => {
      const unknownRoleUser = {
        _id: 'unknown',
        email: 'unknown@taskly.com',
        role: 'SUPERADMIN',
      } as unknown as UserData;

      expect(() => defineAbilityFor(unknownRoleUser)).toThrow(
        'Trying to use unknown role SUPERADMIN'
      );
    });

    it('should throw an error when role is an empty string', () => {
      const emptyRoleUser = {
        _id: 'empty',
        email: 'empty@taskly.com',
        role: '',
      } as unknown as UserData;

      expect(() => defineAbilityFor(emptyRoleUser)).toThrow(
        'Trying to use unknown role'
      );
    });

    it('should throw an error when role is null', () => {
      const nullRoleUser = {
        _id: 'null-role',
        email: 'null@taskly.com',
        role: null,
      } as unknown as UserData;

      expect(() => defineAbilityFor(nullRoleUser)).toThrow(
        'Trying to use unknown role null'
      );
    });
  });

  describe('ability object behavior', () => {
    it('should return an ability object with can and cannot methods', () => {
      const ability = defineAbilityFor(adminUser);

      expect(typeof ability.can).toBe('function');
      expect(typeof ability.cannot).toBe('function');
    });

    it('should produce consistent results across multiple calls', () => {
      const ability1 = defineAbilityFor(memberUser);
      const ability2 = defineAbilityFor(memberUser);

      expect(ability1.can('read', subject('Todo', ownTodo))).toBe(
        ability2.can('read', subject('Todo', ownTodo))
      );
      expect(ability1.can('update', subject('Todo', otherTodo))).toBe(
        ability2.can('update', subject('Todo', otherTodo))
      );
    });
  });
});
