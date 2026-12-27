import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutReplacementForInput } from './csp-porter-assignment-create-without-replacement-for.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutReplacementForInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutReplacementForInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutReplacementForInput)
    create!: CspPorterAssignmentCreateWithoutReplacementForInput;
}
