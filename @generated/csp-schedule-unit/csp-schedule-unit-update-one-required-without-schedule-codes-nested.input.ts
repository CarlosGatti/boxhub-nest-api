import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutScheduleCodesInput } from './csp-schedule-unit-create-without-schedule-codes.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutScheduleCodesInput } from './csp-schedule-unit-create-or-connect-without-schedule-codes.input';
import { CspScheduleUnitUpsertWithoutScheduleCodesInput } from './csp-schedule-unit-upsert-without-schedule-codes.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutScheduleCodesInput } from './csp-schedule-unit-update-to-one-with-where-without-schedule-codes.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutScheduleCodesNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutScheduleCodesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutScheduleCodesInput)
    create?: CspScheduleUnitCreateWithoutScheduleCodesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutScheduleCodesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutScheduleCodesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutScheduleCodesInput;

    @Field(() => CspScheduleUnitUpsertWithoutScheduleCodesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutScheduleCodesInput)
    upsert?: CspScheduleUnitUpsertWithoutScheduleCodesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutScheduleCodesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutScheduleCodesInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutScheduleCodesInput;
}
