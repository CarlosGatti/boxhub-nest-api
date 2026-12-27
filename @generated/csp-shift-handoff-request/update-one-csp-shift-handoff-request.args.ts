import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestUpdateInput } from './csp-shift-handoff-request-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';

@ArgsType()
export class UpdateOneCspShiftHandoffRequestArgs {

    @Field(() => CspShiftHandoffRequestUpdateInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestUpdateInput)
    data!: CspShiftHandoffRequestUpdateInput;

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;
}
