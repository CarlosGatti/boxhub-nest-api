import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestUpdateWithoutRequestInput } from './csp-shift-handoff-request-update-without-request.input';
import { CspShiftHandoffRequestCreateWithoutRequestInput } from './csp-shift-handoff-request-create-without-request.input';

@InputType()
export class CspShiftHandoffRequestUpsertWithWhereUniqueWithoutRequestInput {

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;

    @Field(() => CspShiftHandoffRequestUpdateWithoutRequestInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestUpdateWithoutRequestInput)
    update!: CspShiftHandoffRequestUpdateWithoutRequestInput;

    @Field(() => CspShiftHandoffRequestCreateWithoutRequestInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateWithoutRequestInput)
    create!: CspShiftHandoffRequestCreateWithoutRequestInput;
}
