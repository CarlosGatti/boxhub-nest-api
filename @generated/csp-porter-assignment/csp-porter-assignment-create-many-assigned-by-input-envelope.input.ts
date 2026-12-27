import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyAssignedByInput } from './csp-porter-assignment-create-many-assigned-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentCreateManyAssignedByInputEnvelope {

    @Field(() => [CspPorterAssignmentCreateManyAssignedByInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyAssignedByInput)
    data!: Array<CspPorterAssignmentCreateManyAssignedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
