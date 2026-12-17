import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleCodeWhereUniqueInput } from './csp-schedule-code-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeCreateInput } from './csp-schedule-code-create.input';
import { CspScheduleCodeUpdateInput } from './csp-schedule-code-update.input';

@ArgsType()
export class UpsertOneCspScheduleCodeArgs {

    @Field(() => CspScheduleCodeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleCodeCreateInput, {nullable:false})
    @Type(() => CspScheduleCodeCreateInput)
    create!: CspScheduleCodeCreateInput;

    @Field(() => CspScheduleCodeUpdateInput, {nullable:false})
    @Type(() => CspScheduleCodeUpdateInput)
    update!: CspScheduleCodeUpdateInput;
}
