import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateWithoutAssignmentsInput } from './csp-porter-position-create-without-assignments.input';

@InputType()
export class CspPorterPositionCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterPositionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspPorterPositionCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspPorterPositionCreateWithoutAssignmentsInput)
    create!: CspPorterPositionCreateWithoutAssignmentsInput;
}
