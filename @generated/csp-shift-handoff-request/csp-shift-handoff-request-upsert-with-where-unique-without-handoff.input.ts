import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestUpdateWithoutHandoffInput } from './csp-shift-handoff-request-update-without-handoff.input';
import { CspShiftHandoffRequestCreateWithoutHandoffInput } from './csp-shift-handoff-request-create-without-handoff.input';

@InputType()
export class CspShiftHandoffRequestUpsertWithWhereUniqueWithoutHandoffInput {

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;

    @Field(() => CspShiftHandoffRequestUpdateWithoutHandoffInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestUpdateWithoutHandoffInput)
    update!: CspShiftHandoffRequestUpdateWithoutHandoffInput;

    @Field(() => CspShiftHandoffRequestCreateWithoutHandoffInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateWithoutHandoffInput)
    create!: CspShiftHandoffRequestCreateWithoutHandoffInput;
}
