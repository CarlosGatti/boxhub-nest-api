import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutInmateInput } from './csp-porter-assignment-create-without-inmate.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutInmateInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutInmateInput)
    create!: CspPorterAssignmentCreateWithoutInmateInput;
}
