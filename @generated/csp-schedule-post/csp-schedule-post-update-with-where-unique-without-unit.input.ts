import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Type } from 'class-transformer';
import { CspSchedulePostUpdateWithoutUnitInput } from './csp-schedule-post-update-without-unit.input';

@InputType()
export class CspSchedulePostUpdateWithWhereUniqueWithoutUnitInput {

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:false})
    @Type(() => CspSchedulePostWhereUniqueInput)
    where!: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateWithoutUnitInput)
    data!: CspSchedulePostUpdateWithoutUnitInput;
}
