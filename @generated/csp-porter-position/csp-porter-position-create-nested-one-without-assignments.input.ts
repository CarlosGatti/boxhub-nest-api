import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateWithoutAssignmentsInput } from './csp-porter-position-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateOrConnectWithoutAssignmentsInput } from './csp-porter-position-create-or-connect-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';

@InputType()
export class CspPorterPositionCreateNestedOneWithoutAssignmentsInput {

    @Field(() => CspPorterPositionCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspPorterPositionCreateWithoutAssignmentsInput)
    create?: CspPorterPositionCreateWithoutAssignmentsInput;

    @Field(() => CspPorterPositionCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspPorterPositionCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspPorterPositionCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;
}
