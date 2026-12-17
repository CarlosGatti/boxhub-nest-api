import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateInput } from './csp-schedule-unit-create.input';
import { CspScheduleUnitUpdateInput } from './csp-schedule-unit-update.input';

@ArgsType()
export class UpsertOneCspScheduleUnitArgs {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateInput)
    create!: CspScheduleUnitCreateInput;

    @Field(() => CspScheduleUnitUpdateInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateInput)
    update!: CspScheduleUnitUpdateInput;
}
