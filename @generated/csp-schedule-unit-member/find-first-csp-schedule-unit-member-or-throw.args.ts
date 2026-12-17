import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberOrderByWithRelationInput } from './csp-schedule-unit-member-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitMemberScalarFieldEnum } from './csp-schedule-unit-member-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleUnitMemberOrThrowArgs {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;

    @Field(() => [CspScheduleUnitMemberOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleUnitMemberOrderByWithRelationInput>;

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleUnitMemberScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleUnitMemberScalarFieldEnum>;
}
