import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateInput } from './csp-schedule-post-create.input';
import { CspSchedulePostUpdateInput } from './csp-schedule-post-update.input';

@ArgsType()
export class UpsertOneCspSchedulePostArgs {

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:false})
    @Type(() => CspSchedulePostWhereUniqueInput)
    where!: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostCreateInput, {nullable:false})
    @Type(() => CspSchedulePostCreateInput)
    create!: CspSchedulePostCreateInput;

    @Field(() => CspSchedulePostUpdateInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateInput)
    update!: CspSchedulePostUpdateInput;
}
