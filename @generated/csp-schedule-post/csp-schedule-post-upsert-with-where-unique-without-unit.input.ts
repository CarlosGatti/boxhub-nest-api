import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Type } from 'class-transformer';
import { CspSchedulePostUpdateWithoutUnitInput } from './csp-schedule-post-update-without-unit.input';
import { CspSchedulePostCreateWithoutUnitInput } from './csp-schedule-post-create-without-unit.input';

@InputType()
export class CspSchedulePostUpsertWithWhereUniqueWithoutUnitInput {

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:false})
    @Type(() => CspSchedulePostWhereUniqueInput)
    where!: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateWithoutUnitInput)
    update!: CspSchedulePostUpdateWithoutUnitInput;

    @Field(() => CspSchedulePostCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspSchedulePostCreateWithoutUnitInput)
    create!: CspSchedulePostCreateWithoutUnitInput;
}
