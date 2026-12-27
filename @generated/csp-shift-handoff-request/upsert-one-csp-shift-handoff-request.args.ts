import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestCreateInput } from './csp-shift-handoff-request-create.input';
import { CspShiftHandoffRequestUpdateInput } from './csp-shift-handoff-request-update.input';

@ArgsType()
export class UpsertOneCspShiftHandoffRequestArgs {

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;

    @Field(() => CspShiftHandoffRequestCreateInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateInput)
    create!: CspShiftHandoffRequestCreateInput;

    @Field(() => CspShiftHandoffRequestUpdateInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestUpdateInput)
    update!: CspShiftHandoffRequestUpdateInput;
}
