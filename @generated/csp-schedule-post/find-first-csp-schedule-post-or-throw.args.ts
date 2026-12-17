import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Type } from 'class-transformer';
import { CspSchedulePostOrderByWithRelationInput } from './csp-schedule-post-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspSchedulePostScalarFieldEnum } from './csp-schedule-post-scalar-field.enum';

@ArgsType()
export class FindFirstCspSchedulePostOrThrowArgs {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;

    @Field(() => [CspSchedulePostOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspSchedulePostOrderByWithRelationInput>;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspSchedulePostScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspSchedulePostScalarFieldEnum>;
}
