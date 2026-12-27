import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateInput } from './csp-shift-handoff-create.input';
import { CspShiftHandoffUpdateInput } from './csp-shift-handoff-update.input';

@ArgsType()
export class UpsertOneCspShiftHandoffArgs {

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;

    @Field(() => CspShiftHandoffCreateInput, {nullable:false})
    @Type(() => CspShiftHandoffCreateInput)
    create!: CspShiftHandoffCreateInput;

    @Field(() => CspShiftHandoffUpdateInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateInput)
    update!: CspShiftHandoffUpdateInput;
}
