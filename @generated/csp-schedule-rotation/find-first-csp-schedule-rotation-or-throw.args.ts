import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationOrderByWithRelationInput } from './csp-schedule-rotation-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleRotationScalarFieldEnum } from './csp-schedule-rotation-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleRotationOrThrowArgs {

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    @Type(() => CspScheduleRotationWhereInput)
    where?: CspScheduleRotationWhereInput;

    @Field(() => [CspScheduleRotationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleRotationOrderByWithRelationInput>;

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleRotationScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleRotationScalarFieldEnum>;
}
