import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutFacilityInput } from './csp-porter-assignment-create-without-facility.input';

@InputType()
export class CspPorterAssignmentCreateOrConnectWithoutFacilityInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutFacilityInput)
    create!: CspPorterAssignmentCreateWithoutFacilityInput;
}
