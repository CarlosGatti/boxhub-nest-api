import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitOrderByWithRelationInput } from './csp-schedule-unit-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitScalarFieldEnum } from './csp-schedule-unit-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleUnitOrThrowArgs {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => [CspScheduleUnitOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleUnitOrderByWithRelationInput>;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleUnitScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleUnitScalarFieldEnum>;
}
