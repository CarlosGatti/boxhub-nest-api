import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffUpdateInput } from './csp-shift-handoff-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';

@ArgsType()
export class UpdateOneCspShiftHandoffArgs {

    @Field(() => CspShiftHandoffUpdateInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateInput)
    data!: CspShiftHandoffUpdateInput;

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;
}
