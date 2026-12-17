import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationCreateInput } from './csp-schedule-rotation-create.input';
import { CspScheduleRotationUpdateInput } from './csp-schedule-rotation-update.input';

@ArgsType()
export class UpsertOneCspScheduleRotationArgs {

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleRotationCreateInput, {nullable:false})
    @Type(() => CspScheduleRotationCreateInput)
    create!: CspScheduleRotationCreateInput;

    @Field(() => CspScheduleRotationUpdateInput, {nullable:false})
    @Type(() => CspScheduleRotationUpdateInput)
    update!: CspScheduleRotationUpdateInput;
}
