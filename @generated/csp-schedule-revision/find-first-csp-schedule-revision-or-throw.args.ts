import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionOrderByWithRelationInput } from './csp-schedule-revision-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionScalarFieldEnum } from './csp-schedule-revision-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleRevisionOrThrowArgs {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => [CspScheduleRevisionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleRevisionOrderByWithRelationInput>;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleRevisionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleRevisionScalarFieldEnum>;
}
