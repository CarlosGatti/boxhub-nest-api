import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateInput } from './csp-schedule-unit-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleUnitArgs {

    @Field(() => CspScheduleUnitUpdateInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateInput)
    data!: CspScheduleUnitUpdateInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
