import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutMonthsInput } from './csp-schedule-unit-create-without-months.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutMonthsInput } from './csp-schedule-unit-create-or-connect-without-months.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutMonthsInput {

    @Field(() => CspScheduleUnitCreateWithoutMonthsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutMonthsInput)
    create?: CspScheduleUnitCreateWithoutMonthsInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutMonthsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutMonthsInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutMonthsInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
