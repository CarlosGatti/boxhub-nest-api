import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutRotationsInput } from './csp-schedule-unit-create-without-rotations.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutRotationsInput } from './csp-schedule-unit-create-or-connect-without-rotations.input';
import { CspScheduleUnitUpsertWithoutRotationsInput } from './csp-schedule-unit-upsert-without-rotations.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutRotationsInput } from './csp-schedule-unit-update-to-one-with-where-without-rotations.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutRotationsNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutRotationsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutRotationsInput)
    create?: CspScheduleUnitCreateWithoutRotationsInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutRotationsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutRotationsInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutRotationsInput;

    @Field(() => CspScheduleUnitUpsertWithoutRotationsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutRotationsInput)
    upsert?: CspScheduleUnitUpsertWithoutRotationsInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutRotationsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutRotationsInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutRotationsInput;
}
