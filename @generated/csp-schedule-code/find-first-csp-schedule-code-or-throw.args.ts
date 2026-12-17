import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeWhereInput } from './csp-schedule-code-where.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeOrderByWithRelationInput } from './csp-schedule-code-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleCodeWhereUniqueInput } from './csp-schedule-code-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleCodeScalarFieldEnum } from './csp-schedule-code-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleCodeOrThrowArgs {

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    @Type(() => CspScheduleCodeWhereInput)
    where?: CspScheduleCodeWhereInput;

    @Field(() => [CspScheduleCodeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleCodeOrderByWithRelationInput>;

    @Field(() => CspScheduleCodeWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleCodeScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleCodeScalarFieldEnum>;
}
