import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyEndedByInput } from './csp-porter-assignment-create-many-ended-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentCreateManyEndedByInputEnvelope {

    @Field(() => [CspPorterAssignmentCreateManyEndedByInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyEndedByInput)
    data!: Array<CspPorterAssignmentCreateManyEndedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
