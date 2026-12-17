import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeOrderByWithRelationInput } from './csp-schedule-employee-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleEmployeeScalarFieldEnum } from './csp-schedule-employee-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleEmployeeOrThrowArgs {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;

    @Field(() => [CspScheduleEmployeeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleEmployeeOrderByWithRelationInput>;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleEmployeeScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleEmployeeScalarFieldEnum>;
}
