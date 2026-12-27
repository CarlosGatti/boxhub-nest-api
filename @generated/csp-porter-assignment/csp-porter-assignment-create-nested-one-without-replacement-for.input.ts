import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutReplacementForInput } from './csp-porter-assignment-create-without-replacement-for.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutReplacementForInput } from './csp-porter-assignment-create-or-connect-without-replacement-for.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentCreateNestedOneWithoutReplacementForInput {

    @Field(() => CspPorterAssignmentCreateWithoutReplacementForInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutReplacementForInput)
    create?: CspPorterAssignmentCreateWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentCreateOrConnectWithoutReplacementForInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutReplacementForInput)
    connectOrCreate?: CspPorterAssignmentCreateOrConnectWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;
}
