import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutMonthsInput } from './csp-schedule-unit-create-without-months.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutMonthsInput } from './csp-schedule-unit-create-or-connect-without-months.input';
import { CspScheduleUnitUpsertWithoutMonthsInput } from './csp-schedule-unit-upsert-without-months.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutMonthsInput } from './csp-schedule-unit-update-to-one-with-where-without-months.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutMonthsNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutMonthsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutMonthsInput)
    create?: CspScheduleUnitCreateWithoutMonthsInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutMonthsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutMonthsInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutMonthsInput;

    @Field(() => CspScheduleUnitUpsertWithoutMonthsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutMonthsInput)
    upsert?: CspScheduleUnitUpsertWithoutMonthsInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutMonthsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutMonthsInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutMonthsInput;
}
