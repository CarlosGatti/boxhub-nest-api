import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeUpdateInput } from './csp-schedule-code-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleCodeWhereUniqueInput } from './csp-schedule-code-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleCodeArgs {

    @Field(() => CspScheduleCodeUpdateInput, {nullable:false})
    @Type(() => CspScheduleCodeUpdateInput)
    data!: CspScheduleCodeUpdateInput;

    @Field(() => CspScheduleCodeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>;
}
